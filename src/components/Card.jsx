import { Link } from 'react-router-dom';

function Card({ image, title, description, tags, slug, folder }) {
  const limit = 50;

  const truncatedDescription = description.length > limit 
    ? description.substring(0, limit) + "..." 
    : description;

  return (
    <Link to={`/${folder}/${slug}`} className="bg-white hover-shadow rounded-lg flex flex-col h-full">

        <div className="aspect-video overflow-hidden rounded-t-lg mb-2 bg-slate-500 flex items-center justify-center">
            <img src={image} className="w-full h-full object-contain" alt={title} />
        </div>

        <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-black font-semibold text-sm lg:text-lg mb-1">{title}</h3>
            <p className="text-gray-600 text-xs lg:text-sm leading-relaxed mb-2">
                {truncatedDescription}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
            {tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="bg-indigo-600 text-white text-[10px] px-2 py-1 rounded-xl font-medium">
                    {tag}
                </span>
                ))}
                {tags.length > 3 && (
                    <span className="text-slate-800 text-[10px] self-center italic">
                        +{tags.length - 3} more
                    </span>
                )}
            </div>
        </div>
    </Link>
  );
}

export default Card;