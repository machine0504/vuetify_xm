function setSearch(key, valueObj) {
  console.log(key)
  console.log(valueObj)
  if (localStorage.getItem('searchObj')) {
    let obj = JSON.parse(localStorage.getItem('searchObj'))
    obj[key] = valueObj
    console.log(obj)
    localStorage.setItem('searchObj', JSON.stringify(obj))
  } else {
    let obj = {}
    obj[key] = valueObj
    localStorage.setItem('searchObj', JSON.stringify(obj))
  }
}

function getSearch(key) {
  if (localStorage.getItem('searchObj')) {
    let obj = JSON.parse(localStorage.getItem('searchObj'))
    if (obj[key]) {
      return obj[key]
    } else {
      return {}
    }
  } else {
    return {}
  }
}

export {
  setSearch,
  getSearch
}