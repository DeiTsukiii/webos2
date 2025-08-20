function main(operands = [], flags = []) {
    operands.forEach(path => {
        const resolvedPath = resolvePath(currentPath, path);
        const readedPath = readPath(resolvedPath);
        if (readedPath.error && readedPath.error === 'fileNotExist') return console.log(`cat: ${path}: No such file or directory`);
        else if (readedPath.error) return console.log(readedPath.error);

        if (readedPath.permDenied) return console.log(`cat: ${path}: Permission denied`);
        else if (readedPath.perms[0] !== '-') return console.log(`cat: ${path}: Is a directory`);

        console.log(readedPath.content.replaceAll('[', '&#91;'));
    });
}