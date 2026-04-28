import { Circle } from "./circle.js"

const dome = document.querySelector<HTMLDivElement>("#zombie-dome")!
const counter = document.querySelector("#counter")!
const timerEl = document.querySelector("#timer")!

// create population
const circles: Circle[] = [...Array(100)].map(() =>
    new Circle(
        Math.random() * 600,
        Math.random() * 600,
        Math.random() < 0.1
    )
)

// add to DOM
for (const c of circles) {
    dome.appendChild(c.element)
}

// medic
const medic = new Circle(300, 300, false)
medic.element.classList.add("medic")
dome.appendChild(medic.element)

// timer
const startTime = Date.now()

function update(): void {

    // movement + chasing
    for (const c of circles) {
        if (c.isZombie) {
            const humans = circles.filter(h => !h.isZombie)

            const nearest = humans.sort((a, b) =>
                c.distanceTo(a) - c.distanceTo(b)
            )[0]

            if (nearest && c.distanceTo(nearest) < 120) {
                c.moveToward(nearest)
            } else {
                c.move()
            }
        } else {
            c.move()
        }

        c.draw()
    }

    // infection spread
    for (const a of circles) {
        for (const b of circles) {
            if (a !== b && a.isZombie && !b.isZombie) {
                if (a.distanceTo(b) < 15) {
                    b.setZombie()
                }
            }
        }
    }

    // medic heals zombies
    medic.move()
    medic.draw()

    for (const c of circles) {
        if (c.isZombie && medic.distanceTo(c) < 20) {
            c.setHuman()
        }
    }

    // counter
    const zombieCount = circles.filter(c => c.isZombie).length
    counter.textContent = `Zombies: ${zombieCount} / ${circles.length}`

    // timer
    const time = Math.floor((Date.now() - startTime) / 1000)
    timerEl.textContent = `Time: ${time}s`

    requestAnimationFrame(update)
}

update()