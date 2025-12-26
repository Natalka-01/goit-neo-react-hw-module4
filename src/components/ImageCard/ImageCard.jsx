import css from "./ImageCard.module.css";

const ImageCard = ({ data, onClick }) => {
  return (
    <div className={css.container} onClick={() => onClick(data)}>
      <img 
        className={css.image}
        src={data.urls.small} 
        alt={data.alt_description} 
      />
    </div>
  );
};

export default ImageCard;