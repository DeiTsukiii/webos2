function main(operands = [], flags = []) {
    const long = flags.includes('long') || flags.includes('l');
    const paths = operands.length ? operands : [currentPath];
    paths.forEach((path, index) => {
        const resolvedPath = resolvePath(currentPath, path);
        const readedPath = readPath(resolvedPath);
        if (readedPath.error) return console.log(readedPath.error === 'fileNotExist' ? `ls: cannot access '${path}': No such file or directory` : readedPath.error);
        else if (readedPath.permDenied) return console.log(`ls: cannot open directory '${path}': Permission denied`);
        else if (readedPath.perms[0] != 'd') return console.log(`${long ? `${readedPath.perms}. 1 user user taille date heu:re ` : ''}${path}`);

        const prefix = `WebOS:/${resolvedPath.replace(/\/$/, "")}/`;
        let results = [];

        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);

            if (key.startsWith(prefix)) {
                const rest = key.slice(prefix.length);
                const name = rest.split("/")[0];
                if (name && !results.includes(name)) results.push(name);
            }
        }

        if (!results.length) return
        if (paths.length > 1) console.log(`${path}:`)
        const output = [];
        results.sort();
        results.forEach(result => {
            const readedResult = readPath(resolvePath(resolvedPath, result));
            let color = '\e[97m';
            if (readedResult.perms && readedResult.perms[0] === 'd') color = '\e[94m';
            else if (readedResult.perms && readedResult.perms[0] === '-' && readedResult.perms[3] === 'x') color = '\e[92m';
            if (long) console.log(`${readedResult.perms}. 1 user user taille date heu:re ${color}${result}\e[0m`);
            else output.push(`${color}${result}\e[0m`);
        });
        if (output.length) console.log(output.join("  "));
        if (paths[index + 1]) console.log('')
    });
}
