
import './NotFound.scss';
import Image from '@/shared/ui/Image';
import RouterLink from '@/shared/ui/RouterLink';


const NotFound = () => {
  return (
    <section className="not-found">
      <div className="not-found__wrapper container">
        <div className="not-found__inner">
          <h2 className='not-found__title'>
            Страница не найдена
          </h2>
          <p className="not-found__description">
            Похоже, вы попали на несуществующую страницу. Проверьте адрес или вернитесь на главную.</p>
          <RouterLink to="/" className="not-found__link" routerLinkMode="button">
            На главную
          </RouterLink>
        </div>
        <Image
          className="not-found__image"
          src="@/assets/not-found.png"
          alt="page not found"
          width="400px"
          height="400px"
        />

      </div>

    </section>
  );
}

export default NotFound;