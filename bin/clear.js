function main(operands = [], flags = []) {
    const lines = content.querySelectorAll('.line:not(.active)');
    lines.forEach(line => line.remove());
    inputHistory[inputHistoryIndex] = command.textContent;
}