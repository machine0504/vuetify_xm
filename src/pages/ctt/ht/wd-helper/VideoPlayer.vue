<template>
    <div>
        <video ref="videoPlayer"
               class="video-js"></video>
    </div>
</template>

<script>
import videojs from 'video.js';
import 'video.js/dist/video-js.css'

export default {
    name: "VideoPlayer",
    props: {
        options: {
            type: Object,
            default() {
                return {};
            }
        },
        src: String,
        poster:String,
        type: String,
        value:Boolean,
    },
    data() {
        return {
            defaultOption: {
                autoplay: false,
                controls: true,
                preload: 'none',
                muted: true,
                aspectRatio: '16:9',
                playbackRates: [0.5, 1, 1.5, 2],
            },
            player: null
        }
    },
    watch:{
      value(val){
        if(this.player){
            if(val){
                this.player.play()
            }else{
                this.player.pause()
            }
        }
      }
    },
    mounted() {
        let _this = this
        let option = {...this.defaultOption, ...this.options}
        option.sources = option.src || []
        if (this.src) {
            option.sources.push({
                src: this.src,
                type: this.type || 'video/mp4'
            })
        }
        if(this.value){
            option.autoplay = true
        }
        if(this.poster){
            option.poster = this.poster
        }

        this.player = videojs(this.$refs.videoPlayer, option, function onPlayerReady() {
            // console.log('onPlayerReady', this);
            this.on('pause', function (e) {
                // window.console.log('videoJS: pause');
                _this.$emit('pause')
                _this.$emit('input',false)
            });
            this.on('play', function (e) {
                // window.console.log('videoJS: play ',);
                _this.$emit('play')
                _this.$emit('input',true)
            });
            this.on('ended', function (e) {
                // window.console.log('videoJS: ended');
                _this.$emit('ended')
                _this.$emit('input',false)
            });
            this.on('error', function (e) {
                // window.console.log('videoJS: error');
                _this.$emit('error')
                _this.$emit('input',false)
            });
            this.on('firstplay', function (e) {
                // window.console.log('videoJS: firstplay');
                _this.$emit('firstplay')
                _this.$emit('input',true)
            });
        })

    },
    beforeDestroy() {
        if (this.player) {
            this.player.dispose()
        }
    }
}
</script>
