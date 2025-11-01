let cursorPosition = 0;
let cursorElement = null;
class Element {
    constructor(line) {
        this.raw = line.trim();
        this.hasChildren = this.raw.endsWith('(');
        this.spec = this.hasChildren ? this.raw.slice(0, -1).trim() : this.raw;
        this.children = [];
    }
    feed(lines) {
        while (lines.length > 0) {
            const line = lines.shift().trim();
            if (line === ')') {
                return lines;
            }
            const child = new Element(line);
            this.children.push(child);
            if (child.hasChildren) {
                lines = child.feed(lines);
            }
        }
        return lines;
    }
    render(level = 0) {
        const parts = this.spec.split(/\s+/);
        const type = parts[0];
        const modifiers = parts.slice(1);
        if (type === 'non') {
            return '<div class="non"></div>';
        }
        if (type === 'target') {
            return '<div class="target"></div>';
        }
        if (type === 'target-container') {
            const children = this.children.map(c => c.render(level)).join('\n');
            return `<div class="target-container" data-level="${level}">\n${children}\n</div>`;
        }
        const classes = ['block'];
        for (const mod of modifiers) {
            if (mod === 'impenetrable') {
                classes.push('impenetrable-block');
            } else if (['h', 'v', 'ur', 'ul', 'dr', 'dl'].includes(mod)) {
                classes.push(`${mod}-block`);
            }
        }
        if (type === 'movable') {
            classes.push('movable-block');
        } else if (type === 'immovable') {
            classes.push('immovable-block');
        } else if (type === 'goal') {
            classes.push('goal-block');
        }
        const isPathBlock = modifiers.some(m => ['h', 'v', 'ur', 'ul', 'dr', 'dl'].includes(m));
        if (isPathBlock || modifiers.includes('impenetrable')) {
            classes.push('unzoomable-block');
        }
        const classStr = classes.join(' ');
        if (this.children.length === 0) {
            if (isPathBlock || classStr.includes('impenetrable')) {
                return `<div class="${classStr}"></div>`;
            } else {
                return `<div class="${classStr}">
    <div class="block-container" data-level="${level + 1}">
        <div class="non"></div>
        <div class="non"></div>
        <div class="non"></div>
        <div class="non"></div>
        <div class="non"></div>
        <div class="non"></div>
        <div class="non"></div>
        <div class="non"></div>
        <div class="non"></div>
    </div>
    <div class="space-container" data-level="${level + 1}">
        <div class="space empty-space"></div>
        <div class="space empty-space"></div>
        <div class="space empty-space"></div>
        <div class="space empty-space"></div>
        <div class="space empty-space"></div>
        <div class="space empty-space"></div>
        <div class="space empty-space"></div>
        <div class="space empty-space"></div>
        <div class="space empty-space"></div>
    </div>
</div>`;
            }
        }
        const blockChildren = [];
        const spaceChildren = [];
        let targetContainer = null;
        for (const child of this.children) {
            const childType = child.spec.split(/\s+/)[0];
            if (childType === 'non') {
                blockChildren.push('<div class="non"></div>');
                spaceChildren.push('<div class="space empty-space"></div>');
            } else if (childType === 'target-container') {
                targetContainer = child.render(level + 1);
            } else {
                blockChildren.push(child.render(level + 1));
                spaceChildren.push('<div class="non"></div>');
            }
        }
        const blockHtml = blockChildren.join('\n');
        const spaceHtml = spaceChildren.join('\n');
        return `<div class="${classStr}">${targetContainer ? targetContainer : ''}
    <div class="block-container" data-level="${level + 1}">
${blockHtml}
    </div>
    <div class="space-container" data-level="${level + 1}">
${spaceHtml}
    </div>
</div>`;
    }
}
function parsePuzzle(spec) {
    const content = spec.content;
    const title = spec.title;
    document.getElementById('title').textContent = title;
    const lines = content.split('\n').filter(line => line.trim().length > 0);
    const root = new Element('puzzle (');
    root.feed(lines);
    let targetHtml = '';
    const blockChildren = [];
    const spaceChildren = [];
    for (const child of root.children) {
        const childType = child.spec.split(/\s+/)[0];
        if (childType === 'target-container') {
            targetHtml = child.render(0);
        } else if (childType === 'non') {
            blockChildren.push('<div class="non"></div>');
            spaceChildren.push('<div class="space empty-space"></div>');
        } else {
            blockChildren.push(child.render(1));
            spaceChildren.push('<div class="non"></div>');
        }
    }
    const blockHtml = blockChildren.join('\n');
    const spaceHtml = spaceChildren.join('\n');
    return `<div id="puzzle" data-level="0">
${targetHtml}
<div class="block-container" data-level="1">
    ${blockHtml}
</div>
<div class="space-container" data-level="1">
    ${spaceHtml}
</div>
</div>`;
}
const url = new URL(window.location.href);
const params = new URLSearchParams(url.search);
const levelIndex = parseInt(params.get('levelIndex')) || 0;
const level = levels[levelIndex];
if (level) {
    const puzzleHtml = parsePuzzle(level);
    document.getElementById('puzzle').outerHTML = puzzleHtml;
    function getCurrentAbsoluteCoords() {
        const coordPath = [];
        for (let i = 0; i < zoomStack.length; i++) coordPath.push(zoomStack[i].blockIndex);
        coordPath.push(cursorPosition);
        return coordPath;
    }
    function zoomOutNTimes(requiredZoomOuts) {
        for (i = 0; i < requiredZoomOuts; i++) zoomOut();
    }
    function followPath(startCoords, direction) {
        let currentCoords = getCurrentAbsoluteCoords()
        zoomIntoTargetElement(startCoords);
        const journey = [startCoords];
        currentCoords = [...startCoords];
        let currentDirection = direction;
        let maxAdditionalZoomRequired = 0;
        while (true) {
            let nextCoords;
            switch (currentDirection) {
                case 'up':
                    nextCoords = explodingDots(currentCoords, -3, x => x < 0, 9);
                    break;
                case 'down':
                    nextCoords = explodingDots(currentCoords, 3, x => x > 8, -9);
                    break;
                case 'right':
                    nextCoords = explodingDots(currentCoords, 1, x => x % 3 == 0, -3);
                    break;
                case 'left':
                    nextCoords = explodingDots(currentCoords, -1, x => (x + 3) % 3 == 2, 3);
                    break;
            }
            if (!nextCoords) {
                return null;
            }
            journey.push(nextCoords);
            const requiredZoomOuts = currentCoords.length - matchingPrefixLength(currentCoords, nextCoords) - 1;
            maxAdditionalZoomRequired = Math.max(maxAdditionalZoomRequired, requiredZoomOuts);
            zoomOutNTimes(requiredZoomOuts);
            const nextElement = getBlockAt(nextCoords);
            if (!nextElement) return null;
            if (nextElement.classList.contains('non')) {
                return { finalCoords: nextCoords, journey: journey, additionalZoomOuts: maxAdditionalZoomRequired };
            }
            if (nextElement.classList.contains('block')) {
                const newDirection = getPathDirection(nextElement, currentDirection);
                if (newDirection) {
                    currentDirection = newDirection;
                    currentCoords = nextCoords;
                } else return null;
            } else return null;
        }
    }
    function getPathDirection(block, entryDirection) {
        const pathTypes = {
            'v-block': { up: 'up', down: 'down' },
            'h-block': { left: 'left', right: 'right' },
            'ur-block': { down: 'right', left: 'up' },
            'ul-block': { down: 'left', right: 'up' },
            'dr-block': { up: 'right', left: 'down' },
            'dl-block': { up: 'left', right: 'down' }
        };
        for (const [pathClass, directions] of Object.entries(pathTypes)) if (isA(block, pathClass)) return directions[entryDirection] || null;
        return null;
    }
    function updateDescendantCoordinates(element, newCoords) {
        element.dataset.coords = JSON.stringify(newCoords);
        const blockContainer = element.querySelector(':scope > .block-container');
        const spaceContainer = element.querySelector(':scope > .space-container');
        if (blockContainer) {
            Array.from(blockContainer.children).forEach((child, index) => {
                const childCoords = [...newCoords, index];
                child.dataset.coords = JSON.stringify(childCoords);
                if (child.querySelector(':scope > .block-container') ||
                    child.querySelector(':scope > .space-container')) {
                    updateDescendantCoordinates(child, childCoords);
                }
            });
        }
        if (spaceContainer) {
            Array.from(spaceContainer.children).forEach((child, index) => {
                child.dataset.coords = JSON.stringify([...newCoords, index]);
            });
        }
    }
    function initializeCoordinates(element, coords = []) {
        const blockContainers = element.querySelectorAll('.block-container');
        const spaceContainers = element.querySelectorAll('.space-container');
        visitedContainers = [];
        blockContainers.forEach(container => {
            if (visitedContainers.includes(container)) return
            visitedContainers.push(container);
            Array.from(container.children).forEach((child, index) => {
                const childCoords = [...coords, index];
                if (!child.hasAttribute('data-coords')) {
                    child.dataset.coords = JSON.stringify(childCoords);
                    if (child.classList.contains('block')) {
                        initializeCoordinates(child, childCoords);
                    }
                }
            });
        });
        visitedContainers = [];
        spaceContainers.forEach(container => {
            if (visitedContainers.includes(container)) return;
            visitedContainers.push(container);
            Array.from(container.children).forEach((child, index) => {
                if (!child.hasAttribute('data-coords')) child.dataset.coords = JSON.stringify([...coords, index]);
            });
        });
    }
    initializeCoordinates(document.getElementById('puzzle'));
    function serializePuzzleState() {
        const puzzle = document.getElementById('puzzle');
        return {
            html: puzzle.innerHTML,
            level: puzzle.dataset.level
        };
    }
    function zoomInToBlock(block) {
        const blockIndex = Array.prototype.indexOf.call(block.parentElement.children, block);
        zoomStack.push({
            ...serializePuzzleState(),
            blockIndex: blockIndex
        });
        isZoomed = true;
        const puzzle = document.getElementById('puzzle');
        const blockContainer = block.querySelector('.block-container[data-level="2"]');
        const spaceContainer = block.querySelector('.space-container[data-level="2"]');
        const targetContainer = block.querySelector('.target-container[data-level="2"]');
        if (!blockContainer || !spaceContainer) return;
        let newContent = '';
        if (targetContainer) newContent += targetContainer.outerHTML + '\n';
        newContent += blockContainer.outerHTML + spaceContainer.outerHTML;
        puzzle.innerHTML = newContent;
        puzzle.dataset.level = '0';
        puzzle.querySelectorAll('[data-level]').forEach(el => {
            const currentLevel = parseInt(el.dataset.level);
            el.dataset.level = (currentLevel - 1).toString();
        });
        initializeEventListeners('zoom-in');
        moveCursorTo(4);
    }
    let correctBlockIndex = null;
    function zoomOut() {
        if (zoomStack.length === 0) return;
        const puzzle = document.getElementById('puzzle');
        clearOfEffectiveBlockClasses(puzzle);
        const currentBlockContainer = puzzle.querySelector('.block-container[data-level="1"]').cloneNode(true);
        const currentSpaceContainer = puzzle.querySelector('.space-container[data-level="1"]').cloneNode(true);
        currentBlockContainer.dataset.level = (parseInt(currentBlockContainer.dataset.level) + 1).toString();
        currentSpaceContainer.dataset.level = (parseInt(currentSpaceContainer.dataset.level) + 1).toString();
        currentBlockContainer.querySelectorAll('[data-level]').forEach(el => {
            const currentLevel = parseInt(el.dataset.level);
            el.dataset.level = (currentLevel + 1).toString();
        });
        currentSpaceContainer.querySelectorAll('[data-level]').forEach(el => {
            const currentLevel = parseInt(el.dataset.level);
            el.dataset.level = (currentLevel + 1).toString();
        });
        const previousState = zoomStack.pop();
        const correctBlockIndex = previousState.blockIndex;
        puzzle.innerHTML = previousState.html;
        puzzle.dataset.level = previousState.level;
        const blockContainer = puzzle.querySelector('.block-container[data-level="1"]');
        const targetBlock = blockContainer.children[correctBlockIndex];
        if (targetBlock && targetBlock.classList.contains('block')) {
            const oldBlockContainer = targetBlock.querySelector('.block-container[data-level="2"]');
            const oldSpaceContainer = targetBlock.querySelector('.space-container[data-level="2"]');
            if (oldBlockContainer) {
                targetBlock.replaceChild(currentBlockContainer, oldBlockContainer);
            }
            if (oldSpaceContainer) {
                targetBlock.replaceChild(currentSpaceContainer, oldSpaceContainer);
            }
            const updatedBlockContainer = targetBlock.querySelector('.block-container[data-level="2"]');
            if (updatedBlockContainer) evaluateForMajorPaths(targetBlock, updatedBlockContainer.children);
        }
        if (zoomStack.length === 0) isZoomed = false;
        ['arriving-u', 'arriving-d', 'arriving-l', 'arriving-r'].forEach(cls => {
            [...document.getElementsByClassName(cls)].forEach(e => {
                e.classList.remove(cls);
            });
        });
        initializeEventListeners('zoom-out');
        moveCursorTo(correctBlockIndex);
    }
    let currentHoveredSpace1 = null;
    let currentHoveredSpace2 = null;
    let currentHoveredBlock1 = null;
    let currentHoveredBlock2 = null;
    let isDragging = false;
    let currentDraggingBlock = null;
    let currentDraggingBlockLevel = null;
    let currentSpaceAwaitingDrop = null;
    function areInSamePosition(e1, e2) {
        return (e1.parentElement.parentElement === e2.parentElement.parentElement) && (
            Array.prototype.indexOf.call(e1.parentElement.children, e1) ===
            Array.prototype.indexOf.call(e2.parentElement.children, e2)
        );
    }
    function userWon() {
        target = document.getElementsByClassName('target')[0];
        goalBlock = document.getElementsByClassName('goal-block')[0];
        return target && goalBlock && areInSamePosition(target, goalBlock);
    }
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            if (cursorElement && cursorElement.classList.contains('block') &&
                !cursorElement.classList.contains('unzoomable-block')) {
                zoomInToBlock(cursorElement);
            }
        } else if (event.key === 'Tab') {
            event.preventDefault();
            if (isZoomed) zoomOut();
        } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
            event.preventDefault();
            if (event.shiftKey) {
                if (moveBlock(event.key)) {
                    if (userWon()) {
                        url.searchParams.set('levelIndex', levelIndex + 1);
                        window.location.href = url.toString();
                    }
                }
            } else moveCursor(event.key);
        } else {
            quickSelectIndex = {
                'q': 0,
                'w': 1,
                'e': 2,
                'a': 3,
                's': 4,
                'd': 5,
                'z': 6,
                'x': 7,
                'c': 8
            }[event.key]
            if (quickSelectIndex !== undefined) moveCursorTo(quickSelectIndex);
        }
    });
    let containingBlockOfDragStart = null;
    let neighborsOfDragStart = null;
    function updateCursor() {
        document.querySelectorAll('.keyboard-cursor').forEach(el =>
            el.classList.remove('keyboard-cursor'));
        const level1Container = document.querySelector('.block-container[data-level="1"]');
        if (!level1Container) return;
        const children = Array.from(level1Container.children);
        cursorPosition = Math.max(0, Math.min(cursorPosition, children.length - 1));
        cursorElement = children[cursorPosition];
        if (cursorElement) cursorElement.classList.add('keyboard-cursor');
    }
    function zoomIntoTargetElement(targetCoords) {
        const currentCoords = getCurrentAbsoluteCoords();
        const sublist = targetCoords.slice(currentCoords.length - 1);
        for (let i = 0; i < sublist.length - 1; i++) {
            zoomCandidate = document.getElementById('puzzle').querySelector(':scope > .block-container').children[sublist[i]];
            if (zoomCandidate.classList.contains('unzoomable-block') || zoomCandidate.classList.contains('non')) {
                moveCursorTo(sublist[i]);
                return;
            }
            zoomInToBlock(zoomCandidate);
        }
        moveCursorTo(sublist[sublist.length - 1]);
    }
    function moveCursor(direction) {
        const coords = JSON.parse(cursorElement.dataset.coords);
        switch (direction) {
            case 'ArrowUp': targetCoords = explodingDots(coords, -3, x => x < 0, 9); break;
            case 'ArrowDown': targetCoords = explodingDots(coords, 3, x => x > 8, -9); break;
            case 'ArrowRight': targetCoords = explodingDots(coords, 1, x => x % 3 == 0, -3); break;
            case 'ArrowLeft': targetCoords = explodingDots(coords, -1, x => (x + 3) % 3 == 2, 3); break;
        }
        if (!targetCoords) return;
        const requiredZoomOuts = coords.length - matchingPrefixLength(coords, targetCoords) - 1;
        zoomOutNTimes(requiredZoomOuts);
        zoomIntoTargetElement(targetCoords);
    }
    function moveCursorTo(index) {
        if (index >= 0 && index < 9) {
            cursorPosition = index;
            updateCursor();
        }
    }
    function explodingDots(list, add_value, explode_if, add_on_explosion) {
        listCopy = [...list];
        for (i = listCopy.length - 1; i >= 0; i--) {
            listCopy[i] += add_value;
            if (explode_if(listCopy[i])) listCopy[i] += add_on_explosion;
            else return listCopy
        }
        return null
    }
    function matchingPrefixLength(A, B) {
        let N = 0;
        while (N < A.length && N < B.length && A[N] === B[N]) N++;
        return N;
    }
    function getBlockAt(coords) {
        return document.getElementById('puzzle').querySelector('.block-container [data-coords="' + JSON.stringify(coords) + '"]');
    }
    function determineDirection(fromCoords, toCoords) {
        const lastIdx1 = fromCoords[fromCoords.length - 1];
        const lastIdx2 = toCoords[toCoords.length - 1];
        if (lastIdx2 - lastIdx1 === -3) return 'u';
        if (lastIdx2 - lastIdx1 === 3) return 'd';
        if (lastIdx2 - lastIdx1 === 1 || lastIdx2 - lastIdx1 === -2) return 'r';
        if (lastIdx2 - lastIdx1 === -1 || lastIdx2 - lastIdx1 === 2) return 'l';
        return 'd';
    }
    function moveBlock(direction) {
        if (!cursorElement || !cursorElement.classList.contains('block')) return;
        if (cursorElement.classList.contains('immovable-block')) return;
        const coords = JSON.parse(cursorElement.dataset.coords);
        let targetCoords;
        switch (direction) {
            case 'ArrowUp':
                targetCoords = explodingDots(coords, -3, x => x < 0, 9);
                var pathDirection = 'up';
                break;
            case 'ArrowDown':
                targetCoords = explodingDots(coords, 3, x => x > 8, -9);
                var pathDirection = 'down';
                break;
            case 'ArrowRight':
                targetCoords = explodingDots(coords, 1, x => x % 3 == 0, -3);
                var pathDirection = 'right';
                break;
            case 'ArrowLeft':
                targetCoords = explodingDots(coords, -1, x => (x + 3) % 3 == 2, 3);
                var pathDirection = 'left';
                break;
        }
        if (!targetCoords) return;
        const requiredZoomOuts = coords.length - matchingPrefixLength(coords, targetCoords) - 1;
        zoomOutNTimes(requiredZoomOuts);
        const targetElement = getBlockAt(targetCoords);
        const previousCursorElement = getBlockAt(coords);
        if (!targetElement) return;
        if (targetElement.classList.contains('non')) {
            swapElements(previousCursorElement, targetElement);
            zoomIntoTargetElement(targetCoords);
            const arrivalClass = `arriving-${direction === 'ArrowUp' ? 'u' : direction === 'ArrowDown' ? 'd' : direction === 'ArrowLeft' ? 'l' : 'r'}`;
            ['arriving-u', 'arriving-d', 'arriving-l', 'arriving-r'].forEach(cls => {
                previousCursorElement.classList.remove(cls);
            });
            previousCursorElement.classList.add(arrivalClass);
            return true;
        } else if (targetElement.classList.contains('block')) {
            const exitDirection = getPathDirection(targetElement, pathDirection);
            if (exitDirection) {
                const result = followPath(targetCoords, exitDirection);
                if (result) {
                    const startCoords = JSON.parse(previousCursorElement.dataset.coords);
                    const endCoords = result.finalCoords;
                    const currentCoordsPreSwap = getCurrentAbsoluteCoords()
                    const requiredZoomOutsForSwapping = currentCoordsPreSwap.length - Math.min(matchingPrefixLength(currentCoordsPreSwap, endCoords), matchingPrefixLength(currentCoordsPreSwap, startCoords)) - 1;
                    zoomOutNTimes(requiredZoomOutsForSwapping);
                    const finalElement = getBlockAt(result.finalCoords);
                    const startElement = document.getElementById('puzzle').querySelector('[data-coords="' + previousCursorElement.dataset.coords + '"]');
                    swapElements(startElement, finalElement)
                    evaluateForMajorPaths(startElement.parentElement.parentElement, startElement.parentElement.parentElement.querySelector(':scope > .block-container').children)
                    evaluateForMajorPaths(finalElement.parentElement.parentElement, finalElement.parentElement.parentElement.querySelector(':scope > .block-container').children)
                    const lastDirection = determineDirection(result.journey[result.journey.length - 2], result.journey[result.journey.length - 1]);
                    ['arriving-u', 'arriving-d', 'arriving-l', 'arriving-r'].forEach(cls => {
                        startElement.classList.remove(cls);
                    });
                    startElement.classList.add(`arriving-${lastDirection}`);
                    zoomIntoTargetElement(result.finalCoords);
                    return true;
                }
            }
            return false;
        }
    }
    function initializeEventListeners(animationClass) {
        const puzzle = document.getElementById('puzzle');
        const newPuzzle = puzzle.cloneNode(true);
        newPuzzle.classList.remove('zoom-out');
        newPuzzle.classList.remove('zoom-in');
        void newPuzzle.offsetWidth;
        newPuzzle.classList.add(animationClass);
        puzzle.parentNode.replaceChild(newPuzzle, puzzle);
        initializeCoordinates(document.getElementById('puzzle'));
        updateCursor();
    }
    function isA(element, cls) {
        return element.classList.contains(cls) || element.classList.contains('effectively-' + cls);
    }
    function clearOfEffectiveBlockClasses(block) {
        block.classList.remove(
            'effectively-h-block',
            'effectively-v-block',
            'effectively-ur-block',
            'effectively-ul-block',
            'effectively-dr-block',
            'effectively-dl-block',
        );
    }
    function evaluateForMajorPaths(containingBlock, containedBlocks) {
        clearOfEffectiveBlockClasses(containingBlock);
        if (isA(containedBlocks[1], 'v-block')) {
            if (isA(containedBlocks[3], 'h-block') && isA(containedBlocks[4], 'ul-block')) {
                containingBlock.classList.add('effectively-ul-block');
            } else if (isA(containedBlocks[5], 'h-block') && isA(containedBlocks[4], 'ur-block')) {
                containingBlock.classList.add('effectively-ur-block');
            } else if (isA(containedBlocks[7], 'v-block') && isA(containedBlocks[4], 'v-block')) {
                containingBlock.classList.add('effectively-v-block');
            }
        } else if (isA(containedBlocks[7], 'v-block')) {
            if (isA(containedBlocks[3], 'h-block') && isA(containedBlocks[4], 'dl-block')) {
                containingBlock.classList.add('effectively-dl-block');
            } else if (isA(containedBlocks[5], 'h-block') && isA(containedBlocks[4], 'dr-block')) {
                containingBlock.classList.add('effectively-dr-block');
            }
        } else if (isA(containedBlocks[3], 'h-block') && isA(containedBlocks[4], 'h-block') && isA(containedBlocks[5], 'h-block')) {
            containingBlock.classList.add('effectively-h-block');
        }
    }
    mouseMoveHandler = e => {
        e.preventDefault();
        currentHoveredSpace1 = null;
        currentHoveredSpace2 = null;
        currentHoveredBlock1 = null;
        currentHoveredBlock2 = null;
        if (currentSpaceAwaitingDrop) currentSpaceAwaitingDrop.classList.remove('space-awaiting-drop');
        currentSpaceAwaitingDrop = null;
        const elements = document.elementsFromPoint(e.clientX, e.clientY);
        elements.forEach(el => {
            const level = el.parentElement?.dataset?.level;
            if (el.classList.contains('space')) {
                if (level === '1') currentHoveredSpace1 = el;
                else if (level === '2') currentHoveredSpace2 = el;
                if (currentDraggingBlockLevel == level) currentSpaceAwaitingDrop = el;
            } else if (el.classList.contains('block')) {
                if (level === '1') currentHoveredBlock1 = el;
                else if (level === '2') currentHoveredBlock2 = el;
            }
        });
        if (currentSpaceAwaitingDrop) currentSpaceAwaitingDrop.classList.add('space-awaiting-drop');
    };
    function getTopLevelContainer(currentDraggingBlock, cls) {
        const container = currentDraggingBlock.parentElement.parentElement;
        const spaceContainers = container.querySelectorAll(cls);
        return Array.from(spaceContainers).find(el => el.parentElement === container) || null;
    }
    function updateCoordinatesAfterSwap(el1, el2) {
        const coords1 = el1.dataset.coords;
        const coords2 = el2.dataset.coords;
        el1.dataset.coords = coords2;
        el2.dataset.coords = coords1;
    }
    function swapElements1(el1, el2) {
        const parent1 = el1.parentNode;
        const sibling1 = el1.nextSibling === el2 ? el1 : el1.nextSibling;
        el2.parentNode.insertBefore(el1, el2);
        parent1.insertBefore(el2, sibling1);
        updateCoordinatesAfterSwap(el1, el2);
    }
    function swapElements(el1, el2) {
        const parent1 = el1.parentNode;
        const sibling1 = el1.nextSibling === el2 ? el1 : el1.nextSibling;
        const coords1 = JSON.parse(el1.dataset.coords);
        const coords2 = JSON.parse(el2.dataset.coords);
        el2.parentNode.insertBefore(el1, el2);
        parent1.insertBefore(el2, sibling1);
        updateDescendantCoordinates(el1, coords2);
        updateDescendantCoordinates(el2, coords1);
    }
    initializeEventListeners('zoom-out');
    let zoomStack = [];
    let isZoomed = false;
    moveCursorTo(4);
} else document.getElementById('title').innerText = 'Alright, thanks for playing.';