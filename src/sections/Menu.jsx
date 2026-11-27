import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
import { useState } from 'react'
import { formatPrice } from '../cafes/prices.js'
export default function Menu() {
  return cafe.menuBooks ? <MenuBook /> : <DishMenu />
}

function MenuBook() {
  const [book, setBook] = useState(cafe.menuBooks[0])
  const [index, setIndex] = useState(0)
  const page = book.pages[index]
  return (
    <section id="menu" className="menu-section">
      <Heading content={cafe.menu} />
      <div className="filters flex flex-wrap gap-2" role="group" aria-label="Choose a menu">
        {cafe.menuBooks.map((item) => (
          <button key={item.label} aria-pressed={item === book} onClick={() => { setBook(item); setIndex(0) }}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="menu-reader">
        <label>Menu section
          <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
            {book.pages.map(({ title }, i) => <option value={i} key={title}>{i + 1}. {title}</option>)}
          </select>
        </label>
        <div className="reader-controls">
          <button disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
          <span aria-live="polite">{index + 1} of {book.pages.length}</span>
          <button disabled={index === book.pages.length - 1} onClick={() => setIndex(index + 1)}>Next</button>
        </div>
        <a href={page.src} target="_blank" rel="noreferrer" aria-label={'Open full-size menu for ' + page.title}>
          <img src={page.src} alt={page.title + ' — original Vicolo menu with prices'} width="723" height="1024" />
        </a>
      </div>
    </section>
  )
}

function DishMenu() {
  const [selected, select] = useState(cafe.categories[0])
  if (!selected) return null
  const scan = cafe.images.printedMenu?.[selected.scan]
  return (
    <section id="menu" className="menu-section">
      <Heading content={cafe.menu} />
      <div
        className="filters flex flex-wrap gap-2"
        role="group"
        aria-label={cafe.ui.categories}
      >
        {cafe.categories.map((category) => (
          <button
            key={category.label}
            aria-pressed={selected === category}
            onClick={() => select(category)}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div key={selected.label} className="menu-spread">
        <div className="dish-groups">
          {selected.groups.map((group) => (
            <div key={group.name}>
              <h3>{group.name}</h3>
              <dl>
                {group.items.map(({ name, price }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{formatPrice(price, cafe.currency)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        {scan && (
          <details className="print-menu">
            <summary>{cafe.ui.print}</summary>
            <img
              loading="lazy"
              src={scan}
              alt={cafe.ui.printedAlt + ' · ' + selected.label}
            />
          </details>
        )}
      </div>
    </section>
  )
}
