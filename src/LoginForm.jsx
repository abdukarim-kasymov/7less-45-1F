import { useState } from "react";
import { useLogin } from "./api/useLogin";
import { getMessageError } from "./api/api";
import { Icon } from "./Icon";
import styles from "./LoginForm.module.scss";

const initialState = { username: "", password: "" };

export const LoginForm = () => {
    const [form, setForm] = useState(initialState);
    const [message, setMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const { mutateAsync, isPending } = useLogin();

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (message) setMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isPending) return;
        const username = form.username.trim();
        if (!username || !form.password) {
            setMessage("Введите имя пользователя и пароль.");
            return;
        }
        setMessage("");
        try {
            await mutateAsync({ username, password: form.password });
            setForm(initialState);
        } catch (err) {
            setMessage(
                getMessageError(err) || "Не удалось войти. Попробуйте ещё раз.",
            );
        }
    };

    return (
        <form
            className={styles.form}
            onSubmit={handleSubmit}
            aria-busy={isPending}
        >
            <div className={styles.eyebrow}>01 / ДОСТУП К ПРОФИЛЮ</div>
            <h1 className={styles.title}>
                СНОВА
                <br />В СЕТИ<span>.</span>
            </h1>
            <p className={styles.intro}>
                Добро пожаловать. Войдите в свой аккаунт, чтобы увидеть личное
                дело.
            </p>
            <div className={styles.field}>
                <label htmlFor="web-username">Имя пользователя</label>
                <div className={styles.inputWrap}>
                    <Icon name="user" size={20} />
                    <input
                        id="web-username"
                        type="text"
                        name="username"
                        onChange={onChange}
                        value={form.username}
                        required
                        autoComplete="username"
                        placeholder="username"
                        disabled={isPending}
                    />
                </div>
            </div>
            <div className={styles.field}>
                <label htmlFor="web-password">Пароль</label>
                <div className={styles.inputWrap}>
                    <Icon name="lock" size={20} />
                    <input
                        id="web-password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        onChange={onChange}
                        value={form.password}
                        required
                        autoComplete="current-password"
                        placeholder="Введите пароль"
                        disabled={isPending}
                    />
                    <button
                        type="button"
                        className={styles.passwordToggle}
                        aria-label={
                            showPassword ? "Скрыть пароль" : "Показать пароль"
                        }
                        aria-pressed={showPassword}
                        onClick={() => setShowPassword((prev) => !prev)}
                        disabled={isPending}
                    >
                        <Icon
                            name={showPassword ? "eyeOff" : "eye"}
                            size={20}
                        />
                    </button>
                </div>
            </div>
            {message && (
                <div className={styles.error} role="alert">
                    <Icon name="warning" size={20} />
                    <span>{message}</span>
                </div>
            )}
            <button
                className={styles.submit}
                type="submit"
                disabled={isPending}
            >
                <span>{isPending ? "Входим..." : "Войти в аккаунт"}</span>
                {isPending ? (
                    <span className={styles.spinner} aria-hidden="true" />
                ) : (
                    <Icon name="arrow" size={23} />
                )}
            </button>
        </form>
    );
};
