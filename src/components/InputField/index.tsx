import { Input } from '../Input'
import styles from './InputField.module.css'

type InputFieldProps = React.ComponentProps<"input"> & {
  label: string
}

export const InputField = ({ id, label, ...restProps }: InputFieldProps) => {
  return (
    <div className={styles.inputField}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <Input id={id} {...restProps} />
    </div>
  );
}