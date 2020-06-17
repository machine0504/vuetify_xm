<template>
    <v-layout >
        <iframe class="pdf-iframe" :src="allUrl" style=""></iframe>
    </v-layout>
</template>

<script>
    export default {
        name: "pdfPreview",
        data() {
            return {
                allUrl: ''
            }
        },
        created() {
            console.log(window.location.hash)

            let viewerUrl = window.location.href.replace( window.location.hash, '' ) +   '/pdfjs/web/viewer.html'
            // let fileUrl = encodeURIComponent(
            //     '/file/' + options.fileName )
            // this.allUrl = viewerUrl + '?file=' + fileUrl
            this.allUrl = viewerUrl
            console.log(this.allUrl)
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
