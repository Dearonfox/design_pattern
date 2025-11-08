interface PlayerState {
    readonly name: string;
    play(): void;
    pause(): void;
    stop(): void;
}

class MusicPlayer {
    private state: PlayerState;

    constructor() {
        this.state = new StoppedState(this);
    }

    public setState(state: PlayerState): void {
        this.state = state;
        console.log(`상태 전이 → ${this.state.name}`);
    }

    // 외부에서 호출하는 API (내부적으로 상태 객체에게 위임)
    public play()  { this.state.play(); }
    public pause() { this.state.pause(); }
    public stop()  { this.state.stop(); }

    // 헬퍼: 현재 상태명이 필요하면
    public getStateName() { return this.state.name; }
}

// ---- 구체 상태들 ----
class PlayingState implements PlayerState {
    readonly name = "Playing";
    constructor(private ctx: MusicPlayer) {}
    play()  { console.log("이미 재생 중입니다 ▶"); }
    pause() { console.log("일시정지 ⏸"); this.ctx.setState(new PausedState(this.ctx)); }
    stop()  { console.log("정지 ⏹"); this.ctx.setState(new StoppedState(this.ctx)); }
}

class PausedState implements PlayerState {
    readonly name = "Paused";
    constructor(private ctx: MusicPlayer) {}
    play()  { console.log("재생 재개 ▶"); this.ctx.setState(new PlayingState(this.ctx)); }
    pause() { console.log("이미 일시정지 상태입니다 ⏸"); }
    stop()  { console.log("정지 ⏹"); this.ctx.setState(new StoppedState(this.ctx)); }
}

class StoppedState implements PlayerState {
    readonly name = "Stopped";
    constructor(private ctx: MusicPlayer) {}
    play()  { console.log("재생 시작 ▶"); this.ctx.setState(new PlayingState(this.ctx)); }
    pause() { console.log("정지 상태에서는 일시정지 불가"); }
    stop()  { console.log("이미 정지 상태입니다 ⏹"); }
}

// ------------------ 사용 예시 ------------------
const player = new MusicPlayer();
console.log(player.getStateName()); // Stopped

player.play();   // 재생 시작 ▶ , 상태 전이 → Playing
player.pause();  // 일시정지 ⏸ , 상태 전이 → Paused
player.play();   // 재생 재개 ▶ , 상태 전이 → Playing
player.stop();   // 정지 ⏹ , 상태 전이 → Stopped