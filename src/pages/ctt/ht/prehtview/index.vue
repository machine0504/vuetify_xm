<template>
    <v-layout >
        <iframe class="pdf-iframe" :src="allUrl" id="pdfIframe" ref="pdfIframe"></iframe>
    </v-layout>
</template>

<script>
    export default {
        name: "pdfPreview",
        data() {
            return {
                allUrl: '',
                ywbh:'',
                dhslxh:""
            }
        },
        methods:{
            base64ToBlobUrl ({b64data = '', contentType = 'application/pdf'} = {}) {
                return new Promise((resolve, reject) => {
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
            //路由获取参数信息
                this.dhslxh = this.$route.query.dhslxh
                this.ywbh = this.$route.query.ywbh

                let wjxh= this.$route.query.wjxh

                let viewerUrl = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
                let pdfUrl = window.baseConfig.baseUrl + `/file/downloadpdf?id=${wjxh}`
                console.log(pdfUrl)
                this.allUrl = viewerUrl + '?file=' + window.encodeURIComponent(pdfUrl)
        }
    }
</script>

<style scoped>
    .pdf-iframe{
        width: 100%;
        height: calc(100vh - 65px);
        padding: 0;
        margin: 0;
        background-color: black;
    }
</style>
