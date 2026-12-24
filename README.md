# Aevum Cheat

A browser console-based resource and player editor tool developed for **Aevum Game** (`https://aevumgame.online/`). It allows you to instantly modify your resources, view other players, and make edits in single-player mode.

---

## Features

- **Resource Editing** — Instantly modify resources such as gold, wood, food, and stone.
- **Player List** — Lists all players in the game.
- **Player Detail Panel** — Click on any player to view their resources in a separate panel.

> **Notice:** This tool works **only in single-player mode**. In multiplayer sessions, **real players' resources are not modified**; due to server-side validation, changes do not affect other players and are rejected by the game.

---

## Installation and Usage

### Step 1 — Open the Game
Go to `https://aevumgame.online/` in your browser and wait for the game to fully load.

### Step 2 — Open the Developer Console

Use one of the following key combinations:

| Operating System | Key Combination |
|------------------|-----------------|
| Windows / Linux | `F12` **or** `Ctrl + Shift + J` |
| macOS | `Cmd + Option + J` |

> **What happens?** The developer tools panel opens on the right side of the browser (or at the bottom in some browsers). At the top of this panel, you will see a tab bar with tabs such as **Elements**, **Console**, **Sources**, and **Network**.

### Step 3 — Switch to the Console Tab

Click the tab labeled `Console` in the **tab bar at the top** of the developer tools panel.

> **Can't find it?** When the tab bar is narrow, the `Console` tab may be hidden under the `»` (double arrow) icon. Click the `»` icon and select `Console` from the list.

When you switch to the Console tab, you will see an empty area and a text input field starting with `>` at the bottom. We will paste our code here.

### Step 4 — Enable Pasting Permission

Chrome and some browsers warn you and block pasting on the first attempt for security reasons. In this case, type the following command into the Console area **using your keyboard** (character by character, not copy-paste): allow pasting

After typing, press **Enter**. The console is now ready for pasting. You only need to do this **once**; it will not ask again in future sessions.

> **Note:** If you do not receive any warning when typing this command, pasting is already enabled; you can proceed directly to Step 5.

### Step 5 — Paste and Run the Code

Copy the contents of the `aevum-cheat.js` file in this repository. Paste it into the text field next to the `>` prompt in the Console tab and press **Enter**.

You should see the following message in the console: Aevum Cheat panel is ready

When you see this message, the panel will open in the center of the screen.

---

## Important Warnings

- **Does not work in multiplayer mode.** This cheat is only effective in **single-player** mode. In multiplayer sessions, server-side validation kicks in; **real players' resources are not modified**, changes do not affect other players, and may be rejected by the game.
- **For educational and personal use only.** Do not use this cheat to gain an unfair advantage over other players; such behavior may violate the game's terms of service and result in account restrictions.
- **Responsibility lies with the user.** Any consequences (account ban, data loss, etc.) arising from the use of this code are entirely the user's responsibility.
- **Game updates** may temporarily break the cheat. In such a case, the `window.app.game` structure may have changed; please wait for the next update.

---

## Frequently Asked Questions

**Q: The panel is not opening, what should I do?**
A: The game must be fully loaded. Type `window.app?.game` in the Console tab and press Enter. If it returns `undefined`, the game is not ready yet or you are on a different page.

**Q: I get a "Game not found" warning.**
A: Refresh the game, enter the game from the menu/lobby screen, and run the code again.

**Q: Resources are not changing.**
A: If you are in multiplayer mode, the server may be rejecting the changes. Try single-player mode. In multiplayer sessions, **real players' resources are not modified**.

**Q: I typed `allow pasting` but still can't paste.**
A: Make sure you typed the command character by character and exactly as `allow pasting`. After pressing Enter, the console moves to the next line and pasting will work. If you refresh the browser, you may need to grant this permission again.

**Q: How do I change the language?**
A: You can select Turkish, English, Russian, or Arabic from the **Settings** tab in the panel.

---

## License

This project is licensed under the **MIT License**. See the [`LICENSE`](LICENSE) file for details.

Under the MIT License, you are free to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the software. The only requirement is that you preserve the copyright notice and license text.

---

## License / Lisans / Лицензия / الترخيص

### English
This project is licensed under the **MIT License**. See the [`LICENSE`](LICENSE) file for details.

Under the MIT License, you are free to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the software. The only requirement is that you preserve the copyright notice and license text.

### Türkçe
Bu proje **MIT Lisansı** altında lisanslanmıştır. Detaylar için [`LICENSE`](LICENSE) dosyasına bakın.

MIT Lisansı kapsamında bu projeyi özgürce kullanabilir, kopyalayabilir, değiştirebilir, dağıtabilir ve ticari amaçla kullanabilirsiniz. Tek şart, telif hakkı bildirimini ve lisans metnini korumanızdır.

### Русский
Этот проект распространяется под лицензией **MIT**. Подробности см. в файле [`LICENSE`](LICENSE).

В соответствии с лицензией MIT вы можете свободно использовать, копировать, изменять, объединять, публиковать, распространять, сублицензировать и/или продавать копии программного обеспечения. Единственное требование — сохранять уведомление об авторских правах и текст лицензии.

### العربية
هذا المشروع مرخّص بموجب **رخصة MIT**. راجع ملف [`LICENSE`](LICENSE) للتفاصيل.

بموجب رخصة MIT، لك الحرية في استخدام هذا البرنامج ونسخه وتعديله ودمجه ونشره وتوزيعه وإعادة ترخيصه و/أو بيعه. الشرط الوحيد هو الحفاظ على إشعار حقوق النشر ونص الرخصة.
