import React from 'react'

function Button({ children,props }) {
  return (
    <div className={children.className} {...props}>
      {children.name}
    </div>
  )
}

export default Button