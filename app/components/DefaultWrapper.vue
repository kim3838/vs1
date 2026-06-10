<template>
    <div>

        <!-- Navigation Menu -->
        <nav>
            <div class="h-16 px-5 w-full flex justify-center items-center">
                <NuxtLink :to="'/'">
                    <div class="text-2xl hover:underline cursor-pointer">
                        All Videos
                    </div>
                </NuxtLink>
            </div>
        </nav>

        <!-- Main Content -->
        <main>
            <slot></slot>
        </main>
    </div>
</template>

<script setup lang="ts">

</script>