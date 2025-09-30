import styles from './Input.module.css'

type InputProps = React.ComponentProps<"input">

export const Input = (props: InputProps) => {
  return (
    <input className={styles.input} {...props} />
  );
}