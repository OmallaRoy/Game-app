import noImage from '../assets/no-image-placeholder.webp'
const getCroppedImageUrl = (url:string | null) => {

//      if (!url) {
//     // ✅ fallback placeholder image
//     return "https://placehold.co/600x400?text=No+Image";
//   }

 if (!url) return noImage;

    const target = 'media/';
    const index = url.indexOf(target) + target.length;
    return url.slice(0,index) + 'crop/600/400/' + url.slice(index)
}

export default getCroppedImageUrl