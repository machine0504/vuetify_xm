
import Vue from 'vue'
//添加菜单+路由 
/*开发企业，银行，法院*/
function menuRouter(res, dwlb, typeArray) {
    console.log(res)
    let url = ''
    res.forEach((item, i) => {
        if (item.xtmc === "一体化") {
            typeArray.push({
                name: item.hdmc.indexOf("/") == -1 ? item.hdmc : item.hdmc.split("/")[0],
                fn: () => {
                    Vue.prototype.$bit.router.push(
                        //根据后台返回判断跳转路由
                        item.children.length <= 1 ? item.hddyymxh.indexOf("[") !== -1
                            ? JSON.parse(item.hddyymxh).some((v) => {
                                if (v.role.indexOf(dwlb) !== -1) {
                                    url = v.url.split("~")[0] + item.children[0].ywdyxh;
                                    return url;
                                }
                            }) ? url : "" : item.hddyymxh.split("~")[0] + item.children[0].ywdyxh : "filecard",
                        {
                            data: item.children.length <= 1 ? "" : item.children,
                        },
                        true
                    );
                },
                show: true,
                src:
                    // item.xtmc === "公共" ? require("../../assets/icon.png") : item.hdtb.indexOf("/") == -1
                    // 	? require(`../../assets/icon/${item.hdtb}${dwlb}.svg`)
                    //     : require(`../../assets/icon/${item.hdtb.split("/")[0]}${dwlb}.svg`),
                    (function () {
                        try {
                            return item.hdtb.indexOf("/") == -1
                                ? require(`../../assets/icon/${item.hdtb}${dwlb}.svg`)
                                : require(`../../assets/icon/${item.hdtb.split("/")[0]}${dwlb}.svg`)
                        } catch (e) {
                            return require("../../assets/icon.png")
                        }
                    }())
            });
        } else {
            if (item.xtmc === '交易') {
                typeArray.push({
                    name: item.llywmc,
                    fn: () => {
                        Vue.prototype.$bit.router.push(item.hddyymxh, true);
                    },
                    show: true,
                    // src: require(`../../assets/zjfg1/${item.llywmc
                    // 				.replace(new RegExp(/(：)/g), '')
                    // 				.replace('|', '')
                    // 				.replace('+', '')
                    // 				.replace('/', '')}.svg`)
                    src: require('../../assets/icon.png')
                });
            } else {//公共资源的菜单，按拥有的子级菜单个数，在首页直接展示子菜单并跳转，也不再进入filecard界面
                for (let sunItem of item.children) {
                    typeArray.push({
                        name: sunItem.llywmc + "-" + sunItem.hdmc,//业务名称+步骤
                        fn: () => {
                            Vue.prototype.$bit.router.push(sunItem.hddyymxh, true);
                        },
                        show: true,
                        src: require('../../assets/icon.png')
                    });
                }
            }
        }
    });
    return typeArray
}
//体验师
function menuRouter1(res, dwlb, typeArray) {
    let url = ''
    res.forEach((item, i) => {
        if (item.xtmc === "一体化") {
            if (item.hdmc === '卖抵期房/买抵期房' || item.hdmc === '卖期房/买期房' || item.hdmc === '卖抵现房/买抵现房' || item.hdmc === '卖现房/买现房' || item.hdmc === '转出抵存量房/转入抵存量房' || item.hdmc === '转出存量房/转入存量房') {
                typeArray.push(
                    {
                        name: item.hdmc.split("/")[1],
                        fn: () => {
                            Vue.prototype.$bit.router.push(
                                item.children.length <= 1
                                    ? item.hddyymxh.indexOf("[") !== -1
                                        ? JSON.parse(item.hddyymxh).some((v) => {
                                            if (v.role.indexOf(dwlb) !== -1) {
                                                url =
                                                    v.url.split("~")[0] +
                                                    item.children[0].ywdyxh;
                                                return url;
                                            }
                                        }) ? url : "" : item.hddyymxh.split("~")[0] + item.children[0].ywdyxh : "filecard",
                                {
                                    data: item.children.length <= 1 ? "" : item.children,
                                },
                                true
                            );
                        },
                        show: true,
                        src:
                            // item.xtmc === "一体化" ? require("../../assets/icon.png") : item.hdtb.indexOf("/") == -1
                            // ? require(`../../assets/icon/${item.hdtb}${dwlb}.svg`)
                            // : require(`../../assets/icon/${item.hdtb.split("/")[0]}${dwlb}.svg`)
                            (function () {
                                try {
                                    return item.hdtb.indexOf("/") == -1
                                        ? require(`../../assets/icon/${item.hdtb}${dwlb}.svg`)
                                        : require(`../../assets/icon/${item.hdtb.split("/")[0]}${dwlb}.svg`)
                                } catch (e) {
                                    return require("../../assets/icon.png")
                                }
                            }())
                    },
                    {
                        name: item.hdmc.split("/")[0],
                        fn: () => {
                            Vue.prototype.$bit.router.push(
                                item.children.length <= 1
                                    ? item.hddyymxh.indexOf("[") !== -1
                                        ? JSON.parse(item.hddyymxh).some((v) => {
                                            if (v.role.indexOf(dwlb) !== -1) {
                                                url =
                                                    v.url.split("~")[0] +
                                                    item.children[0].ywdyxh;
                                                return url;
                                            }
                                        }) ? url : "" : item.hddyymxh.split("~")[0] +
                                        item.children[0].ywdyxh : "filecard",
                                {
                                    data: item.children.length <= 1 ? "" : item.children,
                                },
                                true
                            );
                        },
                        show: true,
                        src:
                            // item.xtmc === "一体化" ? require("../../assets/icon.png") : item.hdtb.indexOf("/") == -1
                            // ? require(`../../assets/icon/${item.hdtb}${dwlb}.svg`)
                            // : require(`../../assets/icon/${item.hdtb.split("/")[0]}${dwlb}.svg`)
                            (function () {
                                try {
                                    return item.hdtb.indexOf("/") == -1
                                        ? require(`../../assets/icon/${item.hdtb}${dwlb}.svg`)
                                        : require(`../../assets/icon/${item.hdtb.split("/")[0]}${dwlb}.svg`)
                                } catch (e) {
                                    return require("../../assets/icon.png")
                                }
                            }())
                    }
                );
            } else {
                typeArray.push({
                    name: item.hdmc.indexOf("/") == -1 ? item.hdmc : item.hdmc.split("/")[0],
                    fn: () => {
                        Vue.prototype.$bit.router.push(
                            //根据后台返回判断跳转路由
                            item.children.length <= 1 ? item.hddyymxh.indexOf("[") !== -1
                                ? JSON.parse(item.hddyymxh).some((v) => {
                                    if (v.role.indexOf(dwlb) !== -1) {
                                        url = v.url.split("~")[0] + item.children[0].ywdyxh;
                                        return url;
                                    }
                                }) ? url : "" : item.hddyymxh.split("~")[0] + item.children[0].ywdyxh : "filecard",
                            {
                                data: item.children.length <= 1 ? "" : item.children,
                            },
                            true
                        );
                    },
                    show: true,
                    src:
                        // item.xtmc === "一体化" ? require("../../assets/icon.png") : item.hdtb.indexOf("/") == -1
                        //     ? require(`../../assets/icon/${item.hdtb}${dwlb}.svg`)
                        //     : require(`../../assets/icon/${item.hdtb.split("/")[0]}${dwlb}.svg`),
                        (function () {
                            try {
                                return item.hdtb.indexOf("/") == -1
                                    ? require(`../../assets/icon/${item.hdtb}${dwlb}.svg`)
                                    : require(`../../assets/icon/${item.hdtb.split("/")[0]}${dwlb}.svg`)
                            } catch (e) {
                                return require("../../assets/icon.png")
                            }
                        }())
                });
            }
        } else {
            if (item.xtmc === '交易') {
                typeArray.push({
                    name: item.llywmc,
                    fn: () => {
                        Vue.prototype.$bit.router.push(item.hddyymxh, true);
                    },
                    show: true,
                    // src: require(`../../assets/zjfg1/${item.llywmc
                    // 				.replace(new RegExp(/(：)/g), '')
                    // 				.replace('|', '')
                    // 				.replace('+', '')
                    // 				.replace('/', '')}.svg`)
                    src: require('../../assets/icon.png')
                });
            } else {//公共资源的菜单，按拥有的子级菜单个数，在首页直接展示子菜单并跳转，也不再进入filecard界面
                for (let sunItem of item.children) {
                    typeArray.push({
                        name: sunItem.llywmc + "-" + sunItem.hdmc,//业务名称+步骤
                        fn: () => {
                            Vue.prototype.$bit.router.push(sunItem.hddyymxh, true);
                        },
                        show: true,
                        src: require('../../assets/icon.png')
                    });
                }
            }
        }
    });
    return typeArray
}
//牵头单位
function menuRouter2(res, typeArray){
    res.forEach((item, i) => {
        for (let sunItem of item.children) {
            typeArray.push({
                name: sunItem.llywmc + "-" + sunItem.hdmc,//业务名称+步骤
                fn: () => {
                    Vue.prototype.$bit.router.push(sunItem.hddyymxh.split("~")[0] + item.children[0].ywdyxh, true);
                },
                show: true,
                src: require('../../assets/icon.png')
            });
        }
    });
    return typeArray
}
//去除重复名称
function deleteName(typeArray) {
    let newarr = [];
    typeArray.forEach((v) => {
        var flag = true;
        newarr.forEach((l) => {
            if (v.name === l.name) {
                flag = false;
            }
        });
        if (flag) {
            newarr.push(v);
        }
    });
    return newarr
}
//拼音排序
function spellRow(typeArray) {
    typeArray = typeArray.sort((a, b) => {
        return a.name.localeCompare(b.name, "zh-CN");
    });
    return typeArray
}
//临时显示图标
function showMenu(menuarr, typeArray, expanArray) {
    let liarr = [];
    typeArray.forEach((v) => {
        if (menuarr.indexOf(v.name) !== -1) {
            liarr.push(v);
        } else {
            expanArray.push(v);
        }
    });
    typeArray = liarr;
    return {
        typeArray: typeArray,
        expanArray: expanArray
    }
}
//加载多少图标 然后换行到扩展面板
function expandArr(typeArray, expanArray, initeTypeArray) {
    typeArray.forEach((v, i) => {
        if (document.body.clientWidth > 960) {
            if (i > 15) {
                expanArray.push(v)
            } else {
                initeTypeArray.push(v)
            }
        } else if (document.body.clientWidth > 320) {
            if (i > 9) {
                expanArray.push(v)
            } else {
                initeTypeArray.push(v)
            }
        } else {
            if (i > 6) {
                expanArray.push(v)
            } else {
                initeTypeArray.push(v)
            }
        }
    })
    return {
        expanArray: expanArray,
        initeTypeArray: initeTypeArray
    }
}
//添加菜单+路由 
/*消费者*/
function userRouter(res, grlb, typeArray) {
    console.log(res);
    let newarr = []
    let url = ''
    res.forEach((item, i) => {
        //消费者
        if (item.hdmc === "转出抵存量房/转入抵存量房") {
            typeArray.push(
                {
                    name: item.hdmc.split("/")[1],
                    fn: () => {
                        Vue.prototype.$bit.router.push(
                            item.children.length <= 1
                                ? item.hddyymxh.indexOf("[") !== -1
                                    ? JSON.parse(item.hddyymxh).some((v) => {
                                        if (v.role.indexOf(grlb) !== -1) {
                                            url =
                                                v.url.split("~")[0] +
                                                item.children[0].ywdyxh;
                                            return url;
                                        }
                                    }) ? url : "" : item.hddyymxh.split("~")[0] + item.children[0].ywdyxh : "filecard",
                            {
                                data: item.children.length <= 1 ? "" : item.children,
                            },
                            true
                        );
                    },
                    show: true,
                    src:
                        // item.xtmc === "公共" ? require("../../assets/icon.png") : item.hdtb.indexOf("/") == -1
                        //         ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                        //         : require(`../../assets/icon/${item.hdtb.split("/")[1]}${grlb}.svg`),
                        (function () {
                            try {
                                return item.hdtb.indexOf("/") == -1
                                    ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                                    : require(`../../assets/icon/${item.hdtb.split("/")[1]}${grlb}.svg`)
                            } catch (e) {
                                return require("../../assets/icon.png")
                            }
                        }())
                },
                {
                    name: item.hdmc.split("/")[0],
                    fn: () => {
                        Vue.prototype.$bit.router.push(
                            item.children.length <= 1
                                ? item.hddyymxh.indexOf("[") !== -1
                                    ? JSON.parse(item.hddyymxh).some((v) => {
                                        if (v.role.indexOf(grlb) !== -1) {
                                            url =
                                                v.url.split("~")[0] +
                                                item.children[0].ywdyxh;
                                            return url;
                                        }
                                    }) ? url : "" : item.hddyymxh.split("~")[0] +
                                    item.children[0].ywdyxh : "filecard",
                            {
                                data: item.children.length <= 1 ? "" : item.children,
                            },
                            true
                        );
                    },
                    show: true,
                    src:
                        // item.xtmc === "公共"? require("../../assets/icon.png")
                        //         : item.hdtb.indexOf("/") == -1 ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                        //         : require(`../../assets/icon/${item.hdtb.split("/")[1]}${grlb}.svg`),
                        (function () {
                            try {
                                return item.hdtb.indexOf("/") == -1
                                    ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                                    : require(`../../assets/icon/${item.hdtb.split("/")[1]}${grlb}.svg`)
                            } catch (e) {
                                return require("../../assets/icon.png")
                            }
                        }())
                }
            );
            console.log(88,typeArray)
            typeArray.forEach((item, i) => {
                if (item.name === "转出抵存量房") {
                    newarr = typeArray.splice(i, 1);
                }
            });
            typeArray.unshift(newarr[0]);
        } else {
            if (item.hdmc === "转出存量房/转入存量房") {
                typeArray.push(
                    {
                        name: item.hdmc.split("/")[1],
                        fn: () => {
                            Vue.prototype.$bit.router.push(
                                item.children.length <= 1
                                    ? item.hddyymxh.indexOf("[") !== -1
                                        ? JSON.parse(item.hddyymxh).some((v) => {
                                            if (v.role.indexOf(grlb) !== -1) {
                                                url = v.url.split("~")[0] + item.children[0].ywdyxh;
                                                return url;
                                            }
                                        }) ? url : "" : item.hddyymxh.split("~")[0] +
                                        item.children[0].ywdyxh : "filecard",
                                {
                                    data:
                                        item.children.length <= 1 ? "" : item.children,
                                },
                                true
                            );
                        },
                        show: true,
                        src:
                            // item.xtmc === "公共" ? require("../../assets/icon.png")
                            //     : item.hdtb.indexOf("/") == -1 ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                            //         : require(`../../assets/icon/${item.hdtb.split("/")[1]}${grlb}.svg`),
                            (function () {
                                try {
                                    return item.hdtb.indexOf("/") == -1
                                        ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                                        : require(`../../assets/icon/${item.hdtb.split("/")[1]}${grlb}.svg`)
                                } catch (e) {
                                    return require("../../assets/icon.png")
                                }
                            }())
                    },
                    {
                        name: item.hdmc.split("/")[0],
                        fn: () => {
                            Vue.prototype.$bit.router.push(
                                item.children.length <= 1
                                    ? item.hddyymxh.indexOf("[") !== -1
                                        ? JSON.parse(item.hddyymxh).some((v) => {
                                            if (v.role.indexOf(grlb) !== -1) {
                                                url = v.url.split("~")[0] + item.children[0].ywdyxh;
                                                return url;
                                            }
                                        }) ? url : "" : item.hddyymxh.split("~")[0] + item.children[0].ywdyxh : "filecard",
                                {
                                    data:
                                        item.children.length <= 1 ? "" : item.children,
                                },
                                true
                            );
                        },
                        show: true,
                        src:
                            // item.xtmc === "公共" ? require("../../assets/icon.png") : item.hdtb.indexOf("/") == -1
                            //     ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                            //     : require(`../../assets/icon/${item.hdtb.split("/")[1]}${grlb}.svg`),
                            (function () {
                                try {
                                    return item.hdtb.indexOf("/") == -1
                                        ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                                        : require(`../../assets/icon/${item.hdtb.split("/")[1]}${grlb}.svg`)
                                } catch (e) {
                                    return require("../../assets/icon.png")
                                }
                            }())
                    }
                );
            } else {
                typeArray.push({
                    name:
                        item.hdmc.indexOf("/") === -1
                            ? item.hdmc
                            : item.hdmc.split("/")[1],
                    fn: () => {
                        Vue.prototype.$bit.router.push(
                            item.children.length <= 1
                                ? item.hddyymxh.indexOf("[") !== -1
                                    ? JSON.parse(item.hddyymxh).some((v) => {
                                        if (v.role.indexOf(grlb) !== -1) {
                                            url =
                                                v.url.split("~")[0] +
                                                item.children[0].ywdyxh;
                                            return url;
                                        }
                                    }) ? url : "" : item.hddyymxh.split("~")[0] + item.children[0].ywdyxh : "filecard",
                            {
                                data: item.children.length <= 1 ? "" : item.children,
                            },
                            true
                        );
                    },
                    show: true,
                    src:
                        // item.xtmc === "公共" ? require("../../assets/icon.png") : item.hdtb.indexOf("/") == -1
                        //     ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                        //     : require(`../../assets/icon/${
                        //         item.hdtb.split("/")[1]
                        //         }${grlb}.svg`),
                        (function () {
                            try {
                                return item.hdtb.indexOf("/") == -1
                                    ? require(`../../assets/icon/${item.hdtb}${grlb}.svg`)
                                    : require(`../../assets/icon/${item.hdtb.split("/")[1]}${grlb}.svg`)
                            } catch (e) {
                                return require("../../assets/icon.png")
                            }
                        }())
                });
            }
        }
    });
    return typeArray
}
export {
    menuRouter, menuRouter1,menuRouter2, deleteName, spellRow, userRouter, showMenu, expandArr
}