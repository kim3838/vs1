<template>
    <div>
        <default-wrapper>

            <div class="mx-auto max-w-screen-2xl">

                <div class="p-8 grid grid-cols-3 gap-4">
                    <Thumbnails :videoCollection="videoCollection"/>
                </div>
            </div>
        </default-wrapper>
    </div>
</template>

<script setup lang="ts">

import staticPayload from '@@/public/data/payload.js';

const videoCollection = ref(staticPayload.collection);

</script>
