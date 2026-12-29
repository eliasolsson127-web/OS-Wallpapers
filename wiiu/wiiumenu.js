const fs = require('fs');
const { exec } = require('child_process');

const logFilePath = 'C:\\Program Files (x86)\\Steam\\steamapps\\common\\wallpaper_engine\\log.txt';

const apps = {
    app1: '"placeholder"',steam://rungameid/730
    app2: '"placeholder"',steam://rungameid/236390
    app3: '"placeholder"',
    app4: '"placeholder"',C:\Users\Elias\AppData\Local\Roblox\Versions\version-dad5a61e875c45b3\RobloxPlayerBeta.exe
    app5: '"placeholder"',steam://rungameid/359550
    app6: '"placeholder"',steam://rungameid/1966720
    app7: '"placeholder"',steam://rungameid/3241660
    app8: '"placeholder"',steam://rungameid/3527290
    app9: '"placeholder"',steam://rungameid/739630
    appA: '"placeholder"',steam://rungameid/285900
    appB: '"placeholder"',"C:\Program Files (x86)\Steam\Steam.exe"
    appC: '"placeholder"',C:\Users\Elias\AppData\Local\Discord\Discord.exe --processStart Discord.exe
	appD: '"placeholder"',
	appE: '"placeholder"',
	appF: '"start "" ""ms-settings:accounts"',
	
	usericon: 'start "" ""ms-settings:accounts',
	friends: '"placeholder"',
	social: 'start "" "https://www.google.com/"',
	eshop: 'start "" "https://www.google.com/"',
	web: '"placeholder"',
	notify: 'start "" "https://www.google.com/"',
	media: 'start "" "https://www.google.com/"',
};

function checkWallpaperLog() {
    fs.watchFile(logFilePath, { interval: 100 }, () => {
        fs.readFile(logFilePath, 'utf8', (err, data) => {
            if (err || !data) return;

            for (const keyword in apps) {
                if (data.includes(keyword)) {
                    fs.truncate(logFilePath, 0, err => {
                        if (!err) exec(apps[keyword]);
                    });
                    break;
                }
            }
        });
    });
}

checkWallpaperLog();
