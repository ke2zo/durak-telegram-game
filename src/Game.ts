import { Laya } from "Laya";
import { Stage } from "laya/display/Stage";
import { Stat } from "laya/utils/Stat";
import { Browser } from "laya/utils/Browser";
import { Main } from "./Main";

// Инициализация LayaAir
Laya.init(750, 1334);
Laya.stage.scaleMode = Stage.SCALE_FIXED_WIDTH;
Laya.stage.alignV = Stage.ALIGN_MIDDLE;
Laya.stage.alignH = Stage.ALIGN_CENTER;

// Настройка для мобильных устройств
if (Browser.onMobile) {
    Laya.stage.screenAdaptationEnabled = true;
}

// Показываем статистику производительности
Stat.show(0, 0);

// Запуск игры
new Main();
