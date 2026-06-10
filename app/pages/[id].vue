<template>
    <div>
        <default-wrapper>

            <div class="mx-auto max-w-screen-2xl">

                <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-8">

                        <video
                            autoplay
                            controls
                            controlsList="nodownload">
                            <source :src="videoItem.source">
                        </video>

                        <div class="text-2xl font-bold base-color">
                            {{videoItem.title}}
                        </div>

                        <NuxtLink
                            :to="'/creators/' + videoItem.creator.id">
                            <div class="text-lg font-thin sub-base-color hover:underline cursor-pointer">
                                {{videoItem.creator.name}}
                            </div>
                        </NuxtLink>

                        <div class="my-2 h-px w-full rule-bg"></div>

                        <div class="flex gap-2">
                            <span v-for="tag in videoItem.tags" class="font-thin text-xs tag-bg sub-base-color rounded-md px-1">{{tag}}</span>
                        </div>
                    </div>

                    <div class="col-span-4 flex flex-col space-y-2">
                        <div class="font-semibold text-base">Suggested Videos</div>

                        <div class="flex flex-col gap-2">
                            <Thumbnails :flex-direction="'row'" :videoCollection="relatedVideosCollection"/>
                        </div>
                    </div>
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

const videoItem = _find(videoCollection.value, {id: id});

if(!videoItem){
    throw createError({statusCode: 404, statusMessage: 'Video not found'});
}

const getRelatedVideos = nuxtApp.$getRelatedVideos;

const relatedVideosCollection = getRelatedVideos(videoItem, videoCollection.value);
</script>
