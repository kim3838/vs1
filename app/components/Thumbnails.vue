<template>
    <div
        v-for="(videoItem, index) in videoCollection"
        class="col-span-1 flex gap-2"
        :class="containerFlexDirection">

        <NuxtLink :to="'/' + videoItem.id">
            <div
                class="bg-cover bg-no-repeat"
                :class="thumbnailImageClass"
                :style="{'background-image': 'url(' + videoItem.thumbnail + ')'}"></div>
        </NuxtLink>

        <div>
            <NuxtLink :to="'/' + videoItem.id">
                <div class="text-lg font-bold base-color hover:underline cursor-pointer line-clamp-2">
                    {{videoItem.title}}
                </div>
            </NuxtLink>

            <div class="flex flex-row flex-wrap gap-2">
                <span v-for="tag in videoItem.tags" class="font-thin text-xs tag-bg sub-base-color rounded-sm px-1">{{tag}}</span>
            </div>

            <NuxtLink
                :to="'/creators/' + videoItem.creator.id">
                <div class="text-base font-thin sub-base-color hover:underline cursor-pointer">
                    {{videoItem.creator.name}}
                </div>
            </NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">

const props = defineProps({
    videoCollection: {
        type: Array,
        default: [],
    },
    flexDirection: {
        type: String,
        default: 'col'
    }
});

const containerFlexDirection = computed(() => {
    return {
        'col': 'flex-col',
        'row': 'flex-row',
    }[props.flexDirection];
})

const thumbnailImageClass = computed(() => {
    return {
        'col': 'w-full h-[245px]',
        'row': 'w-[245px] h-[125px]',
    }[props.flexDirection];
})
</script>

<style scoped>

</style>