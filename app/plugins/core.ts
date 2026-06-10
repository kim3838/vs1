
export default defineNuxtPlugin(nuxtApp => {
    const route = useRoute();

    nuxtApp.provide('isRouteActive', function (name: string): boolean {
        return [route.path, _toLower(route.name)].indexOf(_toLower(name)) >= 0;
    });

    nuxtApp.provide('getRelatedVideos', function (videoItem, videoCollection) {

        if (!videoItem) return [];

        return videoCollection.filter(video =>
            video.id !== videoItem.id &&
            video.tags.some(tag => videoItem.tags.includes(tag))
        );
    });

    nuxtApp.provide('getCreatorAndVideos', function (creatorId: string, videoCollection) {

        return {
            creator: videoCollection.find(video => video.creator.id === creatorId)?.creator,
            videos: videoCollection.filter(video => video.creator.id === creatorId)
        };
    });
});