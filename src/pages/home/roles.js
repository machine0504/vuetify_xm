import router from '../../router/router.js'
//开发企业
const companyRoles = () => {
  let companyArray = [
    {
      name: '预售许可新建',
      show: true,
      fn: () => {

      }
    },
    {
      name: '预售许可注销',
      show: true,
      fn: () => {

      }
    },
    {
      name: '现售许可新建',
      show: true,
      fn: () => {

      }
    },
    {
      name: '现售许可注销',
      show: true,
      fn: () => {

      }
    },
    {
      name: '首次登记',
      show: true,
      fn: () => {

      }
    },
    {
      name: '注销登记',
      show: true,
      fn: () => {

      }
    },
    //
    {
      name: '卖期房',
      show: true,
      fn: () => {
		  console.log(123)
        router.push("list?ywxh=12223");
      }
    },
    {
      name: '撤期房',
      show: true,
      fn: () => {

      }
    },
    {
      name: '卖现房',
      show: true,
      fn: () => {
        router.push("list?ywxh=13483");
      }
    },
    {
      name: '撤现房',
      show: true,
      fn: () => {

      }
    },
    //
    {
      name: '期房变更',
      show: true,
      fn: () => {

      }
    },
    {
      name: '现房变更',
      show: true,
      fn: () => {

      }
    },
    //
    {
      name: '在建工程抵押',
      show: true,
      fn: () => {

      }
    },
    {
      name: '在建工程抵押注销',
      show: true,
      fn: () => {

      }
    },
    {
      name: '在建工程最高额抵押',
      show: true,
      fn: () => {

      }
    },
    {
      name: '在建工程最高额抵押注销',
      show: true,
      fn: () => {

      }
    },
    {
      name: '现房抵押',
      show: true,
      fn: () => {

      }
    },
    {
      name: '现房抵押注销',
      show: true,
      fn: () => {

      }
    },
    {
      name: '现房最高额抵押',
      show: true,
      fn: () => {

      }
    },
    {
      name: '现房最高额抵押注销',
      show: true,
      fn: () => {

      }
    },
    //
    {
      name: '期房出租',
      show: true,
      fn: () => {

      }
    },
    {
      name: '期房撤租',
      show: true,
      fn: () => {

      }
    },
    {
      name: '现房出租',
      show: true,
      fn: () => {

      }
    },
    {
      name: '现房撤租',
      show: true,
      fn: () => {

      }
    },
    //
    {
      name: '卖抵期房',
      show: true,
      fn: () => {
        router.push("list?ywxh=13122");
      }
    },
    {
      name: '撤卖抵期房',
      show: true,
      fn: () => {

      }
    },
    {
      name: '卖抵现房',
      show: true,
      fn: () => {

      }
    },
    {
      name: '撤卖抵现房',
      show: true,
      fn: () => {

      }
    },
    {
      name: '转出抵现房',
      show: true,
      fn: () => {

      }
    },
    {
      name: '撤转出抵现房',
      show: true,
      fn: () => {

      }
    },
    {
      name: "工作列表",
      show: true,
      fn: () => {
        router.push("list");
      }
    },
  ]
  return companyArray
}
//住建/房管
const houseBuildRoles = () => {
  let houseBuildArrays = [
    // {
    //   name: "测绘成果备案新建",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "测绘成果备案注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "预售许可新建",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "预售许可注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "预售许可注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖期房",
    //   show: true,
    //   fn: () => {
    //     router.push("ctt/yw/pubyw?ywxh=12225");
    //   }
    // },
    // {
    //   name: "注销买卖期房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "变更",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "在建工程抵押",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "在建工程抵押注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房按揭",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房按揭注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房租赁",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房租赁注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "出租变更",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖抵期房",
    //   show: true,
    //   fn: () => {
    //     router.push("ctt/yw/pubyw?ywxh=13125");
    //   }
    // },
    // {
    //   name: "买卖抵期房注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "现售许可新建",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "现售许可注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖现房",
    //   show: true,
    //   fn: () => {
    //     router.push("ctt/yw/pubyw?ywxh=13488");
    //   }
    // },
    // {
    //   name: "注销买卖现房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "转移存量房",
    //   show: true,
    //   fn: () => {
    //     router.push("ctt/yw/pubyw?ywxh=13843");
    //   }
    // },
    // {
    //   name: "注销存量房转移",
    //   show: true,
    //   fn: () => {
    //     router.push("ctt/yw/pubyw?ywxh=13843");
    //   }
    // },
    // {
    //   name: "现房抵押",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "现房抵押注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "存量房抵押",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "存量房抵押注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "现房租赁",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "现房租赁注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "存量房租赁",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "存量房租赁注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖抵现房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖抵现房注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "转移抵现房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "转移抵现房注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房限制",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房限制注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "工作列表",
    //   show: true,
    //   fn: () => {
    //     router.push("list");
    //   }
    // },
    // {
    //   name: "效率统计",
    //   show: true,
    //   fn: () => {
    //     router.push('chart')
    //   }
    // }
  ]
  return houseBuildArrays
}
//银行 
const moneyRoles = () => {
  let moneyArrays = [
    {
      name: "在建工程抵押",
      show: true,
      fn: () => {

      }
    },
    {
      name: "在建工程抵押注销",
      show: true,
      fn: () => {

      }
    },
    {
      name: "在建工程最高额抵押",
      show: true,
      fn: () => {

      }
    },
    {
      name: "在建工程最高额抵押注销",
      show: true,
      fn: () => {

      }
    },
    {
      name: "现房抵押",
      show: true,
      fn: () => {
        router.push("houses/?ywxh=2031");
      }
    },
    {
      name: "现房抵押注销",
      show: true,
      fn: () => {

      }
    },
    {
      name: "现房最高额抵押",
      show: true,
      fn: () => {

      }
    },
    {
      name: "现房最高额抵押注销",
      show: true,
      fn: () => {

      }
    },
    {
      name: "存量房抵押",
      show: true,
      fn: () => {

      }
    },
    {
      name: "存量房抵押注销",
      show: true,
      fn: () => {

      }
    },
    {
      name: "存量房最高额抵押",
      show: true,
      fn: () => {

      }
    },
    {
      name: "存量房最高额抵押注销",
      show: true,
      fn: () => {

      }
    },
    {
      name: "期房按揭",
      show: true,
      fn: () => {

      }
    },
    {
      name: "期房按揭注销",
      show: true,
      fn: () => {

      }
    },
    {
      name: "期房变更",
      show: true,
      fn: () => {

      }
    },
    {
      name: "现房变更",
      show: true,
      fn: () => {

      }
    },
    {
      name: "存量房变更",
      show: true,
      fn: () => {

      }
    },
    {
      name: "工作列表",
      show: true,
      fn: () => {
        router.push("list");
      }
    }
  ]
  return moneyArrays
}
//资规局
const resouceRoles = () => {
  let resouceArrays = [
    // {
    //   name: "效率统计",
    //   show: true,
    //   fn: () => {
    //     router.push('chart')
    //   }
    // }
  ]
  return resouceArrays
}
//资规
const natureRoles = () => {
  let natureArrays = [
    // {
    //   name: "权籍调查成果备案新建",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "权籍调查成果备案注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖期房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "注销买卖期房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "变更",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "在建工程抵押",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "在建工程抵押注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房按揭",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房按揭注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房限制",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "期房限制注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖抵期房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖抵期房注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "首次登记",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "注销登记",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖现房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "注销买卖现房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "转移存量房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "注销存量房转移",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "现房抵押",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "现房抵押注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "存量房抵押",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "存量房抵押注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "现房限制",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "现房限制注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖抵现房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "买卖抵现房注销",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "转移抵存量房",
    //   show: true,
    //   fn: () => {

    //   }
    // },
    // {
    //   name: "转移抵存量房注销",
    //   show: true,
    //   fn: () => {

    //   }
    // }
  ]
  return natureArrays
}
export {
  companyRoles, houseBuildRoles, moneyRoles, resouceRoles, natureRoles
}