import { useState } from 'react';
import { PhotoAlbumData } from '@/utils/mockData';
import { Camera, Clock, Heart, ChevronLeft, Image as ImageIcon, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PhotoAlbumPage() {
  const navigate = useNavigate();
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [likedPhotos, setLikedPhotos] = useState<Set<string>>(new Set());

  const totalPhotos = PhotoAlbumData.reduce((sum, group) => sum + group.photos.length, 0);
  const totalLikes = PhotoAlbumData.reduce((sum, group) => sum + group.photos.reduce((s, p) => s + (p.likes || 0), 0), 0);

  const toggleLike = (photoId: string) => {
    setLikedPhotos((prev) => {
      const next = new Set(prev);
      if (next.has(photoId)) next.delete(photoId);
      else next.add(photoId);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-ink-50 pb-24">
      {/* Header */}
      <div className="flow-bg px-5 pt-12 pb-16 text-white">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate('/home')} className="p-1.5 rounded-full bg-white/20 backdrop-blur-sm">
            <ChevronLeft size={22} />
          </button>
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Camera size={22} /> 峰会云相册
            </h1>
            <p className="text-xs text-white/80 mt-0.5">按时间线实时更新精彩瞬间</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 text-center border border-white/10">
            <p className="text-lg font-bold">{totalPhotos}</p>
            <p className="text-[10px] text-white/80">精彩照片</p>
          </div>
          <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 text-center border border-white/10">
            <p className="text-lg font-bold">{PhotoAlbumData.length}</p>
            <p className="text-[10px] text-white/80">时间分组</p>
          </div>
          <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 text-center border border-white/10">
            <p className="text-lg font-bold">{totalLikes}</p>
            <p className="text-[10px] text-white/80">累计点赞</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-5 -mt-8">
        <div className="relative">
          {/* 中轴线 */}
          <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-brand-200" />

          {PhotoAlbumData.map((group) => (
            <div key={group.id} className="relative mb-6">
              {/* 时间节点 */}
              <div className="absolute left-1 top-0 w-6 h-6 rounded-full bg-brand-600 border-4 border-white shadow-sm z-10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>

              <div className="ml-10">
                {/* 分组标题 */}
                <div className="bg-white rounded-xl p-3 shadow-sm mb-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-ink-900 text-sm">{group.title}</h2>
                    <span className="text-[10px] text-ink-400 flex items-center gap-1">
                      <Clock size={10} /> {group.time}
                    </span>
                  </div>
                  <p className="text-xs text-ink-500 mt-1">{group.description}</p>
                  <p className="text-[10px] text-ink-400 mt-1.5 flex items-center gap-1">
                    <ImageIcon size={10} /> {group.photos.length} 张照片
                  </p>
                </div>

                {/* 照片网格 */}
                <div className="grid grid-cols-2 gap-2">
                  {group.photos.map((photo) => (
                    <button
                      key={photo.id}
                      onClick={() => setSelectedPhoto(photo.id)}
                      className="relative aspect-square rounded-xl overflow-hidden bg-ink-100 card-hover group"
                    >
                      <img
                        src={photo.thumbnail}
                        alt={photo.title}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-0 inset-x-0 p-2">
                        <p className="text-[10px] text-white font-medium truncate">{photo.title}</p>
                        <p className="text-[9px] text-white/80 flex items-center gap-1">
                          <Clock size={8} /> {photo.time}
                        </p>
                      </div>
                      <div className="absolute top-2 right-2">
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/80 text-ink-700">
                          {photo.category}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部提示 */}
      <div className="px-5 mt-6 text-center">
        <p className="text-xs text-ink-400 flex items-center justify-center gap-1">
          <Users size={12} /> 照片正在实时更新中，请持续关注
        </p>
      </div>

      {/* 大图预览 */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="flex items-center justify-between p-4 text-white">
            <button onClick={() => setSelectedPhoto(null)} className="p-2">
              <ChevronLeft size={24} />
            </button>
            <span className="text-sm font-medium">
              {PhotoAlbumData.flatMap((g) => g.photos).find((p) => p.id === selectedPhoto)?.title}
            </span>
            <div className="w-8" />
          </div>
          <div className="flex-1 flex items-center justify-center p-4">
            <img
              src={PhotoAlbumData.flatMap((g) => g.photos).find((p) => p.id === selectedPhoto)?.thumbnail}
              alt=""
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
          <div className="p-4 flex items-center justify-between text-white">
            <div className="text-xs">
              <p>
                {PhotoAlbumData.flatMap((g) => g.photos).find((p) => p.id === selectedPhoto)?.photographer}
              </p>
              <p className="text-white/60">
                {PhotoAlbumData.flatMap((g) => g.photos).find((p) => p.id === selectedPhoto)?.time}
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleLike(selectedPhoto);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm"
            >
              <Heart
                size={16}
                className={likedPhotos.has(selectedPhoto) ? 'fill-red-500 text-red-500' : ''}
              />
              <span className="text-xs">
                {(PhotoAlbumData.flatMap((g) => g.photos).find((p) => p.id === selectedPhoto)?.likes || 0) +
                  (likedPhotos.has(selectedPhoto) ? 1 : 0)}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
