// import { useEffect, useState } from "react";

import SelectTheme from "./SelectTheme";

// const THEME_KEY = 'react-trainer:theme';

// function getInitialThemeMode() {
//     return localStorage.getItem(THEME_KEY) || 'system';
// }

// function getSystemPrefersDark() {
//     return window.matchMedia('(prefers-color-scheme: dark)').matches;
// }

const Header = () => {
    // const [themeMode, setThemeMode] = useState(getInitialThemeMode);
    // const [systemPrefersDark, setSystemPrefersDark] =
    //     useState(getSystemPrefersDark);

    // // Изменение темы страницы на основе состояния themeMode и системной темы
    // useEffect(() => {
    //     const shouldUseDarkTheme =
    //         themeMode === 'dark' ||
    //         (themeMode === 'system' && systemPrefersDark);

    //     document.documentElement.classList.toggle('dark', shouldUseDarkTheme);
    //     localStorage.setItem(THEME_KEY, themeMode);
    // }, [themeMode, systemPrefersDark])

    // // Прослушка изменения темы в системе
    // useEffect(() => {
    //     const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    //     const handleChange = (event) => setSystemPrefersDark(event.matches);

    //     mediaQuery.addEventListener('change', handleChange);

    //     return () => mediaQuery.removeEventListener('change', handleChange);
    // }, [])

    return (
        <header className="app-header">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
                <a href="/" className="text-lg font-bold tracking-normal">
                    Тренажер Собеседований
                </a>

                <SelectTheme />

                {/* <p>themeMode: {themeMode}</p> */}

                {/* <select
                    value={themeMode}
                    onChange={(e) => setThemeMode(e.target.value)}
                    className="rounded-full border border-line bg-transparent px-4 py-2 pr-4 text-base
                    font-medium outline-none transition-colors hover:border-ink dark:border-zinc-700"
                >
                    <option value="system">Системная</option>
                    <option value="light">Светлая</option>
                    <option value="dark">Тёмная</option>
                </select> */}
            </div>
        </header>
    );
}

export default Header;