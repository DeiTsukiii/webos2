function main(operands = [], flags = []) {
    if (operands.length < 1) return console.log("rm: missing operand\nTry 'rm --help' for more information.");
    const recursive = flags.includes('r') || flags.includes('recursive');
    const force = flags.includes('f') || flags.includes('force');
    operands.forEach(path => {
        const resolvedPath = resolvePath(currentPath, path);
        const parentSplit = resolvedPath.split('/')
        parentSplit.pop();
        const parentPath = parentSplit.join('/') || '/';
        const readedParent = readPath(parentPath);
        if (readedParent.error) return console.log(readedParent.error === 'fileNotExist' ? `rm: cannot remove '${path}': No such file or directory` : readedParent.error);
        else if (readedParent.perms && readedParent.perms[0] !== 'd') return console.log(`rm: cannot remove ${path}: Not a directory`);
        const readedPath = readPath(resolvedPath);
        if (readedPath.error) return console.log(readedPath.error === 'fileNotExist' ? `rm: cannot remove '${path}': No such file or directory` : readedPath.error);
        else if (readedPath.perms && readedPath.perms[0] !== '-' && !recursive) return console.log(`rm: cannot remove '${path}': Is a directory`);
        const pathsToRemove = [];
        const prefix = `WebOS:/${resolvedPath}`;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith(prefix)) pathsToRemove.push(key.replace('WebOS:/', ''));
        }
        pathsToRemove.forEach(pathToRm => {
            if (force) localStorage.removeItem(`WebOS:/${pathToRm}`);
            else {
                
            }
        });
    });
}