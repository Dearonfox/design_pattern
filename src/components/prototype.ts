interface Prototype<T> {
    clone(): T; // 자신과 동일한 복제본을 반환
}

// 예시: 문서와 페이지(배열/객체 포함 → 깊은 복제 확인용)
class Page {
    constructor(public no: number, public text: string) {}
}

class Doc implements Prototype<Doc> {
    constructor(public title: string, public pages: Page[]) {}

    // 핵심: 새 인스턴스를 만들되 내부 참조들도 새로 복제 (깊은 복제)
    clone(): Doc {
        const clonedPages = this.pages.map(p => new Page(p.no, p.text));
        return new Doc(this.title, clonedPages);
    }

    print(): void {
        console.log(`📄 ${this.title}`);
        this.pages.forEach(p => console.log(` - [${p.no}] ${p.text}`));
    }
}

// ------------------ 사용 예시 ------------------

// 1) 원본 생성
const original = new Doc("디자인 패턴 정리", [
    new Page(1, "프로토타입은 복제를 통해 생성 비용을 줄인다."),
    new Page(2, "원본과 독립적인 사본을 만들어야 한다."),
]);

// 2) 복제본 생성
const copy = original.clone();

// 3) 서로 다른 객체인지 확인
console.log(original === copy);               // false
console.log(original.pages === copy.pages);   // false (배열 참조도 다름)
console.log(original.pages[0] === copy.pages[0]); // false (내부 객체도 새로 생성)

// 4) 복제본만 수정
copy.title = "복제본: 디자인 패턴 정리";
copy.pages[1].text = "복제본에서 내용 변경 (원본 영향 X)";

// 5) 출력 확인
original.print();
/*
📄 디자인 패턴 정리
 - [1] 프로토타입은 복제를 통해 생성 비용을 줄인다.
 - [2] 원본과 독립적인 사본을 만들어야 한다.
*/

copy.print();