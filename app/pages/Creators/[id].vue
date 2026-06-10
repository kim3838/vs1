<template>
    <div>
        <default-wrapper>

            <div class="mx-auto max-w-screen-2xl">

                <div class="text-lg font-bold base-color">
                    {{creator.name}}
                </div>
                <div class="text-base font-thin sub-base-color">
                    {{creator.description}}
                </div>

                <div class="mt-16 font-semibold text-base">Videos</div>

                <div class="grid grid-cols-3 gap-4">
                    <Thumbnails :videoCollection="creatorVideosCollection"/>
                </div>
            </div>
        </default-wrapper>
    </div>
</template>

<script setup lang="ts">

import staticPayload from '@@/public/data/payload.js';

const route = useRoute();
const nuxtApp = useNuxtApp();
const id = route.params.id;

const videoCollection = ref(staticPayload.collection);

const getCreatorAndVideos = nuxtApp.$getCreatorAndVideos;

const creatorAndVideos = getCreatorAndVideos(id, videoCollection.value);

const creator = creatorAndVideos.creator;
const creatorVideosCollection = creatorAndVideos.videos;

if(!creator){
    throw createError({statusCode: 404, statusMessage: 'Creator not found'});
}
</script>
