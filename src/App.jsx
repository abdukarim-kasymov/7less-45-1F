import { LoginForm } from "./LoginForm";
import { Profile } from "./Profile";
import { useAuthStore } from "./store/auth";
import { Icon } from "./Icon";
import styles from "./App.module.scss";

export default function App() {
    const isAuth = useAuthStore((store) => !!store.accessToken);

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <header className={styles.header}>
                    <div className={styles.brand}>
                        <span className={styles.brandIcon}><Icon name="spider" size={26}/></span>
                        <span>WEB<span className={styles.brandSlash}>/</span>ID</span>
                    </div>
                    <div className={styles.headerCaption}>ЛИЧНЫЙ КАБИНЕТ <span>//</span> VOL. 01</div>
                    <div className={styles.issue}><span className={styles.issueDot}/> PRIVATE ACCESS</div>
                </header>

                <div className={styles.spread}>
                    <section className={styles.cover} aria-label="Иллюстрация в стиле комикса">
                        <div className={styles.coverTop}>
                            <span className={styles.stamp}>ORIGIN<br/>STORY</span>
                            <span className={styles.issueNumber}>№ 01</span>
                        </div>
                        <div className={styles.coverCopy}>
                            <span className={styles.coverTag}><span/> THE SECRET IDENTITY</span>
                            <p className={styles.coverHeading}>ЗА<br/>МАСКОЙ<span>.</span></p>
                            <p className={styles.coverDescription}>У каждого героя есть своя история.</p>
                        </div>
                        <div className={styles.coverRail} aria-hidden="true">WEB/ID &nbsp; — &nbsp; 001</div>
                    </section>
                    <section className={styles.sheet} aria-label={isAuth ? "Профиль пользователя" : "Вход в аккаунт"}>
                        <div className={styles.sheetHeader}>
                            <span>WEB/ID // {isAuth ? "PROFILE" : "ACCESS"}</span>
                            <span className={styles.sheetIndex}>FILE / 01</span>
                        </div>
                        <div className={styles.sheetContent}>
                            {isAuth ? <Profile /> : <LoginForm />}
                        </div>
                        <div className={styles.sheetFooter}>
                            <span><Icon name="lock" size={14}/> ЛИЧНЫЙ КАБИНЕТ</span>
                            <div className={styles.barcode} aria-hidden="true"/>
                        </div>
                    </section>
                </div>
                <footer className={styles.footer}>
                    <span>WEB/ID © 2026</span>
                    <span>С БОЛЬШОЙ СИЛОЙ — БОЛЬШАЯ ОТВЕТСТВЕННОСТЬ.</span>
                    <span>EARTH — 001</span>
                </footer>
            </div>
        </main>
    );
}
