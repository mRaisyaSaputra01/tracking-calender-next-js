'use client'

import Image from "next/image"
import ThemeDark from "@/public/dark.svg"
import ThemeLight from "@/public/light.svg"
import { useTheme } from "@/component/Layout"

const ThemeButton = () => {
    const { isDark, setIsDark } = useTheme()

    return (
        <button className="dark-light"
            onClick={() => setIsDark(!isDark)
            }>
            <Image src={isDark ? ThemeDark : ThemeLight} alt="Theme Icon" />
        </button>
    )
}


export default ThemeButton