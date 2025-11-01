const levels = [
    {
        content: `
            target-container (
                non
                non
                non
                non
                non
                target
                non
                non
                non
            )
            non
            non
            non
            goal
            non
            non
            non
            non
            non
        `,
        title: 'Arrows, QWEASDZXC, Shift-Arrows'
    },
    {
        content: `
            target-container (
                non
                non
                target
                non
                non
                non
                non
                non
                non
            )
            non
            immovable
            non
            non
            movable
            non
            goal
            immovable
            non
        `,
        title: 'Movable vs Immovable'
    },
    {
        content: `
            non
            non
            non
            non
            immovable (
                target-container (
                    non
                    non
                    non
                    non
                    non
                    target
                    non
                    non
                    non
                )
                non
                non
                non
                goal
                non
                non
                non
                non
                non
            )
            non
            non
            non
            non
        `,
        title: 'Enter & Tab'
    },
    {
        content: `
            non
            non
            non
            non
            non
            non
            immovable (
                non
                non
                non
                non
                non
                non
                non
                non
                immovable (
                    non
                    immovable
                    immovable
                    non
                    immovable
                    non
                    non
                    immovable (
                        non
                        non
                        non
                        non
                        goal
                        non
                        non
                        non
                        non
                    )
                    non
                )
            )
            immovable (
                non
                non
                non
                non
                non
                non
                immovable (
                    immovable
                    immovable
                    non
                    non
                    immovable
                    non
                    non
                    immovable (
                        target-container (
                            non
                            non
                            non
                            non
                            target
                            non
                            non
                            non
                            non
                        )
                        non
                        non
                        non
                        non
                        non
                        non
                        non
                        non
                        non
                    )
                    non
                )
                non
                non
            )
            non
        `,
        title: 'Membrane-to-Membrane'
    },
    {
        content: `
            immovable impenetrable
            non
            immovable (
                target-container (
                    non
                    non
                    non
                    non
                    target
                    non
                    non
                    non
                    non
                )
                non
                non
                non
                non
                non
                non
                non
                non
                non
            )
            immovable impenetrable
            movable
            immovable impenetrable
            immovable (
                non
                non
                non
                non
                goal
                non
                non
                non
                non
            )
            non
            immovable impenetrable
        `,
        title: 'Lift'
    },
    {
        content: `
            immovable impenetrable
            non
            immovable (
                non
                non
                non
                non
                movable (
                    target-container (
                        non
                        non
                        non
                        non
                        target
                        non
                        non
                        non
                        non
                    )
                    non
                    non
                    non
                    non
                    non
                    non
                    non
                    non
                    non
                )
                non
                non
                non
                non
            )
            immovable impenetrable
            movable (
                immovable
                non
                immovable impenetrable
                immovable impenetrable
                movable
                immovable impenetrable
                immovable impenetrable
                non
                immovable
            )
            immovable impenetrable
            immovable (
                non
                non
                non
                non
                movable (
                    non
                    non
                    non
                    non
                    goal
                    non
                    non
                    non
                    non
                )
                non
                non
                non
                non
            )
            non
            immovable impenetrable
        `,
        title: 'Double Lift'
    },
    {
        content: `
            target-container (
                non
                non
                target
                non
                non
                non
                non
                non
                non
            )
            immovable dr
            immovable h
            non
            immovable ur
            non
            immovable dl
            goal
            immovable h
            non
        `,
        title: 'Paths'
    },
    {
        content: `
            target-container (
                non
                non
                non
                non
                non
                target
                non
                non
                non
            )
            non
            immovable impenetrable
            non
            goal
            immovable (
                non
                non
                non
                immovable h
                immovable (
                    non
                    non
                    non
                    immovable h
                    immovable (
                        non
                        non
                        non
                        immovable h
                        immovable (
                            non
                            non
                            non
                            immovable h
                            non
                            immovable h
                            non
                            movable h
                            non
                        )
                        immovable h
                        non
                        non
                        non
                    )
                    immovable h
                    non
                    non
                    non
                )
                immovable h
                non
                non
                non
            )
            non
            non
            immovable impenetrable
            non
        `,
        title: 'Repair'
    },
    {
        content: `
            immovable (
                non
                non
                non
                non
                goal (
                    non
                    immovable impenetrable
                    non
                    immovable impenetrable
                    non
                    immovable impenetrable
                    non
                    immovable impenetrable
                    non
                )
                non
                non
                non
                non
            )
            immovable (
                non
                immovable impenetrable
                non
                non
                immovable (
                    non
                    non
                    immovable impenetrable
                    non
                    immovable h
                    immovable h
                    non
                    non
                    immovable impenetrable
                )
                non
                non
                immovable impenetrable
                non
            )
            immovable (
                non
                non
                non
                non
                non
                non
                non
                non
                non
            )
            immovable (
                non
                non
                non
                immovable impenetrable
                immovable (
                    non
                    non
                    non
                    non
                    immovable v
                    non
                    immovable impenetrable
                    immovable v
                    immovable impenetrable
                )
                immovable impenetrable
                non
                non
                non
            )
            immovable (
                immovable (
                    non
                    non
                    non
                    non
                    movable h
                    non
                    non
                    non
                    non
                )
                immovable impenetrable
                immovable (
                    non
                    non
                    non
                    non
                    movable v
                    non
                    non
                    non
                    non
                )
                immovable impenetrable
                immovable impenetrable
                immovable impenetrable
                immovable (
                    non
                    non
                    non
                    non
                    movable v
                    non
                    non
                    non
                    non
                )
                immovable impenetrable
                immovable (
                    non
                    non
                    non
                    non
                    movable h
                    non
                    non
                    non
                    non
                )
            )
            immovable (
                non
                non
                non
                immovable impenetrable
                immovable impenetrable
                immovable impenetrable
                non
                non
                non
            )
            immovable (
                non
                non
                non
                non
                non
                non
                non
                non
                non
            )
            immovable (
                non
                immovable impenetrable
                non
                non
                immovable (
                    non
                    non
                    immovable impenetrable
                    non
                    immovable h
                    immovable h
                    non
                    non
                    immovable impenetrable
                )
                non
                non
                immovable impenetrable
                non
            )
            immovable (
                target-container (
                    non
                    non
                    non
                    non
                    target
                    non
                    non
                    non
                    non
                )
                non
                non
                non
                non
                non
                non
                non
                non
                non
            )
        `,
        title: 'Gates'
    },
    {
        content: `
            target-container (
                non
                target
                non
                non
                non
                non
                non
                non
                non
            )
            movable (
                non
                non
                non
                immovable h
                immovable h
                non
                immovable impenetrable
                immovable impenetrable
                non
            )
            non
            movable (
                non
                non
                non
                non
                immovable impenetrable
                immovable impenetrable
                non
                immovable impenetrable
                immovable impenetrable
            )
            immovable (
                non
                non
                immovable impenetrable
                non
                movable v
                immovable impenetrable
                immovable impenetrable
                immovable impenetrable
                immovable impenetrable
            )
            immovable (
                immovable impenetrable
                non
                immovable v
                immovable impenetrable
                immovable v
                immovable v
                immovable impenetrable
                immovable v
                immovable v
            )
            immovable impenetrable
            non
            goal (
                non
                non
                non
                non
                movable h
                non
                non
                non
                non
            )
            non
        `,
        title: 'Rhino & Oxpecker 1'
    },
    {
        content: `
            target-container (
                non
                non
                non
                target
                non
                non
                non
                non
                non
            )
            immovable impenetrable
            non
            immovable impenetrable
            non
            immovable (
                non
                non
                non
                movable v
                non
                movable h
                non
                non
                non
            )
            non
            immovable impenetrable
            goal (
                immovable impenetrable
                movable dr
                immovable impenetrable
                movable ur
                immovable impenetrable
                non
                immovable impenetrable
                movable ul
                immovable impenetrable
            )
            immovable impenetrable
        `,
        title: 'Carousel (warning: annoying)'
    },
    {
        content: `
            target-container (
                non
                non
                non
                non
                non
                target
                non
                non
                non
            )
            immovable impenetrable
            goal (
                non
                non
                non
                non
                non
                immovable (
                    non
                    non
                    non
                    non
                    movable ul
                    non
                    non
                    non
                    non
                )
                non
                immovable impenetrable
                non
            )
            immovable (
                immovable impenetrable
                movable dl
                non
                immovable (
                    immovable impenetrable
                    non
                    non
                    immovable h
                    immovable h
                    immovable h
                    immovable impenetrable
                    non
                    non
                )
                movable (
                    non
                    non
                    non
                    immovable dl
                    non
                    non
                    immovable ur
                    immovable dl
                    non
                )
                immovable (
                    non
                    immovable v
                    non
                    immovable h
                    non
                    non
                    non
                    non
                    non
                )
                immovable impenetrable
                immovable (
                    non
                    immovable v
                    non
                    non
                    immovable v
                    non
                    non
                    immovable v
                    non
                )
                non
            )
            immovable impenetrable
            movable (
                immovable impenetrable
                immovable
                immovable impenetrable
                non
                non
                non
                non
                non
                non
            )
            non
            immovable impenetrable
            immovable impenetrable
            immovable impenetrable
        `,
        title: 'Rhino & Oxpecker 2'
    },
    {
        content: `
            immovable impenetrable
            non
            immovable (
                non
                non
                non
                non
                movable (
                    immovable impenetrable
                    immovable impenetrable
                    immovable impenetrable
                    non
                    immovable impenetrable
                    non
                    immovable impenetrable
                    immovable impenetrable
                    immovable impenetrable
                )
                immovable impenetrable
                non
                non
                non
            )
            movable (
                immovable impenetrable
                movable dr
                immovable impenetrable
                movable ur
                immovable (
                    non
                    non
                    non
                    non
                    goal
                    non
                    non
                    non
                    non
                )
                movable dl
                immovable impenetrable
                non
                immovable impenetrable
            )
            immovable (
                non
                non
                non
                movable v
                non
                movable h
                non
                non
                non
            )
            non
            immovable (
                non
                non
                non
                immovable impenetrable
                immovable (
                    target-container (
                        non
                        non
                        non
                        non
                        target
                        non
                        non
                        non
                        non
                    )
                    non
                    non
                    non
                    non
                    non
                    non
                    non
                    non
                    non
                )
                non
                non
                non
                non
            )
            non
            immovable impenetrable
        `,
        title: 'Carousel and Carrier (warning: very annoying)'
    }
]