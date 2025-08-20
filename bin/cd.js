function main(operands=[], flags=[]) {
    const targetPath = operands[0] ? operands[0] : '/home/user';
    const resolvedTargetPath = resolvePath(currentPath, targetPath);
    const readedTargetPath = readPath(resolvedTargetPath);
    if (readedTargetPath.error) return console.log(readedTargetPath.error === 'fileNotExist' ? `bash: cd: ${targetPath}: No such file or directory` : readedTargetPath.error);
    else if (readedTargetPath.perms && readedTargetPath.perms[3] !== 'x') return console.log(`bash: cd: ${targetPath}: Permission denied`);
    else if (readedTargetPath.perms && readedTargetPath.perms[0] !== 'd') return console.log(`bash: cd: ${targetPath}: Not a directory`)
    currentPath = resolvedTargetPath;
}