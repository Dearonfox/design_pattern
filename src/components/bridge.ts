// =============== Implementor ===============
interface Renderer {
    renderButton(label: string): void;
    renderCheckbox(checked: boolean): void;
}

// 구체 구현 1: Windows 스타일
class WindowsRenderer implements Renderer {
    renderButton(label: string): void {
        console.log(`[Windows] ☐ Button :: ${label}`);
    }
    renderCheckbox(checked: boolean): void {
        console.log(`[Windows] ${checked ? "☑" : "☐"} Checkbox`);
    }
}

// 구체 구현 2: Mac 스타일
class MacRenderer implements Renderer {
    renderButton(label: string): void {
        console.log(`[Mac] ■ Button :: ${label}`);
    }
    renderCheckbox(checked: boolean): void {
        console.log(`[Mac] ${checked ? "✔" : "□"} Checkbox`);
    }
}

// =============== Abstraction ===============
abstract class Control {
    constructor(protected renderer: Renderer) {}
    public setRenderer(r: Renderer): void { this.renderer = r; }
    public abstract draw(): void;
}

// 정제된 추상 1: 버튼
class ButtonControl extends Control {
    constructor(renderer: Renderer, private label: string) { super(renderer); }
    public setLabel(label: string): void { this.label = label; }
    public draw(): void { this.renderer.renderButton(this.label); }
}

// 정제된 추상 2: 체크박스
class CheckboxControl extends Control {
    constructor(renderer: Renderer, private checked = false) { super(renderer); }
    public toggle(): void { this.checked = !this.checked; }
    public draw(): void { this.renderer.renderCheckbox(this.checked); }
}

// ------------------ 사용 예시 ------------------

// 1) 구현체(플랫폼) 준비
const win = new WindowsRenderer();
const mac = new MacRenderer();

// 2) 컨트롤(추상) + 구현체 조합
const okButton = new ButtonControl(win, "확인");
const termsCheckbox = new CheckboxControl(win, false);

// 3) 렌더링
okButton.draw();         // [Windows] ☐ Button :: 확인
termsCheckbox.draw();    // [Windows] ☐ Checkbox

// 4) 상태 변경/동작
termsCheckbox.toggle();
termsCheckbox.draw();    // [Windows] ☑ Checkbox

// 5) 런타임에 구현체 교체 (브릿지의 핵심!)
okButton.setRenderer(mac);
termsCheckbox.setRenderer(mac);

// 6) 다시 렌더링 (동일 컨트롤, 다른 플랫폼 스타일)
okButton.draw();         // [Mac] ■ Button :: 확인
termsCheckbox.draw();    // [Mac] ✔ Checkbox

// 7) 라벨 변경도 가능
okButton.setLabel("OK");
okButton.draw();