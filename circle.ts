export class Circle {
    private x: number
    private y: number
    private r: number
    private div: HTMLDivElement

    constructor(x: number, y: number, isZombie: boolean, r: number = 6) {
        this.x = x
        this.y = y
        this.r = r

        this.div = document.createElement("div")
        this.div.classList.add("circle")

        if (isZombie) {
            this.div.classList.add("zombie")
        } else {
            this.div.classList.add("human")
        }

        this.draw()
    }

    get element(): HTMLDivElement {
        return this.div
    }

    get isZombie(): boolean {
        return this.div.classList.contains("zombie")
    }

    setZombie(): void {
        this.div.classList.remove("human")
        this.div.classList.add("zombie")
    }

    setHuman(): void {
        this.div.classList.remove("zombie")
        this.div.classList.add("human")
    }

    move(): void {
        this.x += Math.random() * 4 - 2
        this.y += Math.random() * 4 - 2
    }

    moveToward(target: Circle): void {
        const dx = target.x - this.x
        const dy = target.y - this.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist > 0) {
            this.x += dx / dist
            this.y += dy / dist
        }
    }

    distanceTo(other: Circle): number {
        const dx = this.x - other.x
        const dy = this.y - other.y
        return Math.sqrt(dx * dx + dy * dy)
    }

    draw(): void {
        this.div.style.left = `${this.x - this.r}px`
        this.div.style.top = `${this.y - this.r}px`
    }
}