function addExpandArray(e, v) {
    console.log(e)
    if (document.body.clientWidth > 960) {
        if (e.length > 11) {
            for (let i in e) {
                if (i > 10) {
                    v.push(e[i]);
                }
            }
        }
    } else {
        if (e.length > 7) {
            for (let i in e) {
                if (i > 6) {
                    v.push(e[i]);
                }
            }
        }
    }
}
function deleteExpandArray(e, x) {
    if (e.length > 0) {
        e = e.filter(item => {
            let list = x.map(v => v.name)
            return !list.includes(item.name)
        })
    }
}
function selectExpandArray(e, v, x) {
    e = e.filter(item => {
        let list = v.map(v => v.name);
        return !list.includes(item.name);
    });
    if (x.length > 0) {
        x = x.filter(item => {
            let list = v.map(v => v.name);
            return !list.includes(item.name);
        });
    }
}
export {
    addExpandArray, deleteExpandArray, selectExpandArray
}