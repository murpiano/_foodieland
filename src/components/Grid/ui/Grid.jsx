import clsx from 'clsx';
import './Grid.scss';

export default (props) => {
  const { className, children, columns } = props;

  return (
    <ul className={clsx(`grid grid--${columns}`, className)}>
      {children.map((children, index) => (
        <li
          className='grid__item'
          key={index}
        >
          {children}
        </li>
      ))}
    </ul>
  );
};
