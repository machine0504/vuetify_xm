<template>
    <v-app>
    <v-container fluid>
          <v-file-input
            class="upload-file"
            v-model="fileInfo"
            required
            full-width
            height="80"
            :rules="[v => !!v || '文件必选']"
            show-size
            accept=".jpg, .png, .jpeg"
            @change="uploadFile()"
            label="点击选择文件，文件格后缀为：.jpg、.png .jpeg"
          ></v-file-input>

    </v-container>
    </v-app>
</template>

<script>


export default {
    name: "ext-device-demo",
    data() {
        return {
            fileInfo: [],
        }
    },
    watch: {

    },
    methods: {
        uploadFile() {
            console.log(this.fileInfo);
            var maxSize = 0.5 * 1024 * 1024; // 0.5M
            var minSize = 0.2 * 1024 * 1024; // 200K
            
            var photoCompress = new this.$bit.PhotoCompress(minSize, maxSize);
            photoCompress.compress(this.fileInfo, function(file) {
                    var r = new FileReader()
                    r.readAsDataURL(file)
                    r.onload = function(e) {
                        console.log("压缩后大小：" + file.size / 1024);
                        console.log("压缩后文件：");
                        console.log(file);
                    }
                });
        }

    },
    created() {

    },
    mounted() {

    },
}
</script>

