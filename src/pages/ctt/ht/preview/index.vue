<template>
    <v-layout >
        <iframe class="pdf-iframe" :src="allUrl" id="pdfIframe" ref="pdfIframe"></iframe>
    </v-layout>
</template>

<script>
    import {createPreviewFile} from '../../../../apis/ctt-ht'

    export default {
        name: "pdfPreview",
        data() {
            return {
                allUrl: ''
            }
        },
        methods:{
            base64ToBlobUrl ({b64data = '', contentType = 'application/pdf', sliceSize = 512} = {}) {
                return new Promise((resolve, reject) => {
                    // 使用 atob() 方法将数据解码
                    // let byteCharacters = window.atob(b64data);
                    // let byteArrays = [];
                    // for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
                    //     let slice = byteCharacters.slice(offset, offset + sliceSize);
                    //     let byteNumbers = [];
                    //     for (let i = 0; i < slice.length; i++) {
                    //         byteNumbers.push(slice.charCodeAt(i));
                    //     }
                    //     // 8 位无符号整数值的类型化数组。内容将初始化为 0。
                    //     // 如果无法分配请求数目的字节，则将引发异常。
                    //     byteArrays.push(new Uint8Array(byteNumbers));
                    // }


                    let result = new Blob([this.base64ToUint8Array(b64data)], {
                        type: contentType
                    })
                    let blobUrl = window.URL.createObjectURL(result)
                    resolve(blobUrl)
                })
            },
            base64ToUint8Array(base64Str){
                let raw = window.atob(base64Str);
                let rawLength = raw.length;
                let array = new Uint8Array(new ArrayBuffer(rawLength));
                for(let i = 0; i < rawLength; i++) {
                    array[i] = raw.charCodeAt(i);
                }
                return array
            }
        },
        mounted() {
            let ywbh = 202006100001
            let data = { parameter:{
                    needSign:"false",
                    template :{
                        id:1001,
                        queryParameter:"ywbh:" + ywbh,
                        pageType:"A4"
                    }
                }
            }
            let that = this;
            createPreviewFile(data).then( result =>{
                let viewerUrl = window.location.href.replace( window.location.hash, '' ) +   '/pdfjs/web/viewer.html'
                // window.localStorage.setItem('pdfPreviewContent',that.base64ToUint8Array(result.file))
                //  this.$refs.pdfIframe.contentWindow.pdfContent = window.atob(result.file)
                //  console.log(window.frames['pdfIframe'])
                //  window.frames['pdfIframe'].pdfContent ='123'

                // this.allUrl = viewerUrl + '?file=localStorage'
                this.base64ToBlobUrl(result.file).then( pdfUrl =>{
                     console.log(pdfUrl)
                    that.allUrl = viewerUrl + '?file=' + window.encodeURIComponent(pdfUrl + '')
                    console.log(this.allUrl)
                })
            })
        }
    }
</script>

<style scoped>
    .pdf-iframe{
        width: 100%;
        height: calc(100vh - 65px);
        padding: 0;
        margin: 0;
    }
</style>
