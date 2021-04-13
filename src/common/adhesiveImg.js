function adhesive(files){
    return new Promise(function(resolve, reject){
    //要传入的图片文件数组
        let imgFiles = []

    //传入参数判断转为file对象
        function httpImg(httpSrc,imgArr){
        //初始化参数
            let imgs = imgArr
            let width = 0
            let height =0 
            let srcLength = httpSrc.length
            let i = 0

            if(httpSrc.length>0){
                httpSrc.forEach(item=>{
                let src= item
                let xhr = new XMLHttpRequest();
                xhr.open("GET",src);
                xhr.responseType='blob'
                xhr.send();
                xhr.onload =function(){
                const fileblob = xhr.response
                const file = new window.File( [fileblob],'图片1',{ type: fileblob.type });
                imgs.push(file)
                i++
                if(i===srcLength){
                   imgConcat(imgs)
                }
            }
        })
        }else{
            setTimeout(()=>{
                imgConcat(imgs)
            },0)
            
        }
        //将file文件数组转换为image对象数组
        const filesToInstances = (files, callback) => {
          const length = files.length
          let instances = []
          let finished = 0
          files.forEach((file, index) => {
              const reader = new FileReader()
              // 把文件读为 dataUrl
              reader.readAsDataURL(file)
              reader.onload = e => {
                  const image = new Image()
                  image.src = e.target.result
                  image.onload = () => {
                      // 图片实例化成功后存起来
                      instances[index] = image
                      finished ++
                      if (finished === length) {
                          callback(instances)
                      }
                  }
              }
          })
      }
     // 拼图
        const drawImages = (images, callback) => {
            const widths = images.map(item => height /item.height  * item.width);
            const canvas = document.createElement('canvas')
            canvas.height = height
            canvas.width = widths.reduce((total, current) => total + current)
            const context = canvas.getContext('2d')
            let x = 0
            images.forEach((item, index) => {
                const width = widths[index]
                context.drawImage(item, x, 0, width, height)
                x = x+width+20
            })
            callback(canvas.toDataURL('image/png'))
        }

        function imgConcat(files){
            var file = files[0];
            var img = new Image();
            var reader = new FileReader();
            if (file.type.indexOf("image") == 0) {
                reader.readAsDataURL(file);
            }
        // 文件base64化，以便获知图片原始尺寸
            reader.onload = function(e) {
                img.src = e.target.result;
                img.onload = function(){
                    width = this.width;
                    height = this.height;
                }
            }
            filesToInstances(files, instances => {
                drawImages(instances, finalImageUrl => {
               //将获得base64通过promise传出
                    resolve(finalImageUrl)
            })
            })
        }
        //执行图片合并方法结束
        }

    

    //将base64文件转换为file文件
    function dataURLtoFile(dataurl, filename) {
        var arr = dataurl.split(","),
        mime = arr[0].match(/:(.*?);/)[1],
        bstr = atob(arr[1]),
        n = bstr.length,
        u8arr = new Uint8Array(n);
        while (n--) {
             u8arr[n] = bstr.charCodeAt(n);
           }
        return new File([u8arr], filename, { type: mime });
     }

     //httpurl需要请求数据，所以单独保存一个数组
     let hhtpsrcArr = []
     //将传入的原始数组进行判断，如果是file类型直接传入，httpurl类型需要先请求数据转换为file，base64直接转换
    files.forEach(item => {
        if(item instanceof File){
            imgFiles.push(item)
        }else if(item.indexOf('base64')>=0){
          let base = dataURLtoFile(item,'base64wenjian')
          imgFiles.push(base)
        }
        else{
            hhtpsrcArr.push(item)
        }
    });
    //将整理好的http数组和file数组传入方法
    httpImg(hhtpsrcArr,imgFiles)
    
    })
}

export default adhesive


