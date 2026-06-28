export default function InputEmail({ email, setEmail }) {
  const handleChange = (e) => {
    setEmail(e.target.value)
  }

  return (
    <div className={`etc-input ${email ? 'has-value' : ''}`}>
      <input
        type='email'
        className='input-field'
        placeholder='이메일'
        value={email}
        onChange={handleChange}
      />
    </div>
  )
}
