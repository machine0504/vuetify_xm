<template>
    <component :is="component"
               @update:component="component = $event"
               :cfg="cfg[component]"
               :zy-name="cfg.name"
               :ywdl="$route.query.ywdl"
               :ywxh="$route.query.ywxh"></component>
</template>

<script>
    import cfg from './cfg'

    export default {
        name: "djq",
        components: {...cfg.component},
        data() {
            return {
                cfg,
                component: 'List',
            }
        },
    }
</script>
