import { useState } from "react";
import { getMessageError } from "./api/api";
import { useMe } from "./api/useMe";
import { Icon } from "./Icon";
import styles from "./Profile.module.scss";
import { useLogout } from "./api/useLogout";

const formatValue = (value) =>
    value === null || value === undefined || value === ""
        ? "Не указано"
        : String(value);
const formatAge = (age) => {
    if (age === null || age === undefined || age === "") return "Не указан";
    const number = Number(age);
    if (!Number.isFinite(number)) return formatValue(age);
    const last = Math.abs(number) % 10;
    const lastTwo = Math.abs(number) % 100;
    const unit =
        lastTwo >= 11 && lastTwo <= 14
            ? "лет"
            : last === 1
              ? "год"
              : last >= 2 && last <= 4
                ? "года"
                : "лет";
    return `${number} ${unit}`;
};

function Avatar({ me }) {
    const [failed, setFailed] = useState(false);
    const initials =
        [me.firstName, me.lastName]
            .filter(Boolean)
            .map((name) => name[0])
            .join("")
            .toUpperCase() ||
        me.username?.[0]?.toUpperCase() ||
        "?";

    return (
        <div className={styles.avatar}>
            {me.image && !failed ? (
                <img
                    src={me.image}
                    alt={me.username || "Фото профиля"}
                    onError={() => setFailed(true)}
                    width={86}
                    height={86}
                />
            ) : (
                <span aria-label="Инициалы пользователя">{initials}</span>
            )}
            <span className={styles.avatarCorner} aria-hidden="true" />
        </div>
    );
}

function ProfileRow({ icon, label, value }) {
    return (
        <div className={styles.detailRow}>
            <dt>
                <span className={styles.detailIcon}>
                    <Icon name={icon} size={19} />
                </span>
                {label}
            </dt>
            <dd>{value}</dd>
        </div>
    );
}

function Skeleton() {
    return (
        <div
            className={styles.profile}
            aria-busy="true"
            aria-label="Загружается профиль"
            role="status"
        >
            <div className={styles.eyebrow}>01 / ИДЕНТИФИКАЦИЯ</div>
            <h1 className={styles.title}>
                ЛИЧНОЕ
                <br />
                ДЕЛО<span>.</span>
            </h1>
            <div className={styles.skeletonIdentity}>
                <div className={styles.skeletonAvatar} />
                <div className={styles.skeletonText}>
                    <span />
                    <span />
                </div>
            </div>
            <div className={styles.skeletonRows}>
                {[0, 1, 2].map((n) => (
                    <div key={n}>
                        <span />
                        <span />
                    </div>
                ))}
            </div>
            <p className={styles.skeletonLabel}>Загружается профиль...</p>
        </div>
    );
}

export const Profile = () => {
    const {
        data: me,
        isLoading,
        isError,
        error,
        refetch,
        isFetching,
    } = useMe();
    const handleLogout = useLogout();

    if (isLoading) return <Skeleton />;

    if (isError || !me) {
        return (
            <div className={styles.profile}>
                <div className={styles.eyebrow}>01 / ИДЕНТИФИКАЦИЯ</div>
                <h1 className={styles.title}>
                    НЕТ
                    <br />
                    СВЯЗИ<span>.</span>
                </h1>
                <div
                    className={styles.notice}
                    role={isError ? "alert" : "status"}
                >
                    <Icon name="warning" size={30} />
                    <div>
                        <h2>
                            {isError
                                ? "Не удалось загрузить профиль"
                                : "Профиль не найден"}
                        </h2>
                        <p>
                            {isError
                                ? getMessageError(error) ||
                                  "Проверьте соединение и попробуйте снова."
                                : "Сервер не вернул данные пользователя."}
                        </p>
                    </div>
                </div>
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => refetch()}
                    disabled={isFetching}
                >
                    <Icon name="refresh" size={20} />
                    {isFetching ? "Загрузка..." : "Повторить"}
                </button>
                <button
                    className={styles.secondaryButton}
                    onClick={handleLogout}
                    type="button"
                >
                    <Icon name="logout" size={20} />
                    Выйти из аккаунта
                </button>
            </div>
        );
    }

    return (
        <div className={styles.profile}>
            <div className={styles.eyebrow}>01 / ИДЕНТИФИКАЦИЯ</div>
            <h1 className={styles.title}>
                ЛИЧНОЕ
                <br />
                ДЕЛО<span>.</span>
            </h1>
            <div className={styles.identity}>
                <Avatar key={me.image || me.username} me={me} />
                <div className={styles.identityText}>
                    <span className={styles.status}>
                        <i /> СЕССИЯ АКТИВНА
                    </span>
                    <h2>
                        {[me.firstName, me.lastName]
                            .filter(Boolean)
                            .join(" ") ||
                            me.username ||
                            "Пользователь"}
                    </h2>
                    <p>@{me.username || "unknown"}</p>
                </div>
            </div>
            <dl className={styles.details}>
                <ProfileRow
                    icon="mail"
                    label="Почта"
                    value={formatValue(me.email)}
                />
                <ProfileRow
                    icon="user"
                    label="Возраст"
                    value={formatAge(me.age)}
                />
                <ProfileRow
                    icon="phone"
                    label="Телефон"
                    value={formatValue(me.phone)}
                />
            </dl>
            <button
                className={styles.secondaryButton}
                type="button"
                onClick={handleLogout}
            >
                <Icon name="logout" size={20} /> Выйти из аккаунта{" "}
                <Icon name="arrow" className={styles.endIcon} size={20} />
            </button>
        </div>
    );
};
