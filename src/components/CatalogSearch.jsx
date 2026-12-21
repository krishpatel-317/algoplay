import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import { searchItems } from '../utils/catalogUtils.js'
import { Tag, TextInput } from './ui'

const MAX_RESULTS = 8

export function CatalogSearch({ className = '' }) {
  const navigate = useNavigate()
  const containerRef = useRef(null)
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const trimmed = query.trim()
  const results = useMemo(
    () => (trimmed ? searchItems(trimmed).slice(0, MAX_RESULTS) : []),
    [trimmed],
  )
  const availableIndices = useMemo(
    () =>
      results.reduce((acc, item, index) => {
        if (item.status === 'available') acc.push(index)
        return acc
      }, []),
    [results],
  )

  const showDropdown = isOpen && trimmed.length > 0
  const listboxId = 'hero-search-results'

  useEffect(() => {
    if (!showDropdown) return
    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false)
        setActiveIndex(-1)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [showDropdown])

  const selectItem = (item) => {
    if (!item || item.status !== 'available') return
    setIsOpen(false)
    setActiveIndex(-1)
    setQuery('')
    navigate(item.path)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      if (showDropdown) {
        event.preventDefault()
        setIsOpen(false)
        setActiveIndex(-1)
      }
      return
    }

    if (event.key === 'ArrowDown') {
      if (!trimmed) return
      event.preventDefault()
      setIsOpen(true)
      if (availableIndices.length === 0) return
      const currentPos = availableIndices.indexOf(activeIndex)
      const nextPos = currentPos === -1 ? 0 : (currentPos + 1) % availableIndices.length
      setActiveIndex(availableIndices[nextPos])
      return
    }

    if (event.key === 'ArrowUp') {
      if (!trimmed) return
      event.preventDefault()
      setIsOpen(true)
      if (availableIndices.length === 0) return
      const currentPos = availableIndices.indexOf(activeIndex)
      const prevPos =
        currentPos <= 0 ? availableIndices.length - 1 : currentPos - 1
      setActiveIndex(availableIndices[prevPos])
      return
    }

    if (event.key === 'Enter' && trimmed) {
      const targetIndex =
        activeIndex >= 0 && results[activeIndex]?.status === 'available'
          ? activeIndex
          : availableIndices[0]
      if (targetIndex !== undefined) {
        event.preventDefault()
        selectItem(results[targetIndex])
      }
    }
  }

  const activeOptionId =
    showDropdown && activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined

  return (
    <div
      ref={containerRef}
      onBlur={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget)) {
          setIsOpen(false)
          setActiveIndex(-1)
        }
      }}
      className={`relative ${className}`.trim()}
    >
      <TextInput
        id="home-topic-search"
        label="Search topics"
        hideLabel
        type="search"
        role="combobox"
        autoComplete="off"
        aria-expanded={showDropdown}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={activeOptionId}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setIsOpen(true)
          setActiveIndex(-1)
        }}
        onFocus={() => {
          if (trimmed) setIsOpen(true)
        }}
        onKeyDown={handleKeyDown}
        placeholder="Search binary search, push, BFS..."
        icon={<Search size={16} strokeWidth={1.75} />}
        className="w-full"
      />

      {showDropdown ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Matching topics"
          className="panel absolute left-0 right-0 top-[calc(100%+8px)] z-30 p-1.5 bg-white/95 max-h-[340px] overflow-y-auto"
        >
          {results.length > 0 ? (
            <ul className="flex flex-col gap-0.5">
              {results.map((item, index) => {
                const isAvailable = item.status === 'available'
                const isActive = index === activeIndex && isAvailable

                return (
                  <li
                    key={`${item.categoryId}-${item.groupId}-${item.id}`}
                    id={`${listboxId}-${index}`}
                    role="option"
                    aria-selected={isActive}
                    aria-disabled={!isAvailable}
                    onMouseDown={(event) => {
                      event.preventDefault()
                    }}
                    onMouseEnter={() => {
                      if (isAvailable) setActiveIndex(index)
                    }}
                    onClick={() => {
                      if (isAvailable) selectItem(item)
                    }}
                    className={
                      isAvailable
                        ? `w-full rounded px-3 py-2 flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer ${
                            isActive
                              ? 'bg-cobalt-tint/70 text-ink'
                              : 'text-ink hover:bg-white/90'
                          }`
                        : 'w-full rounded px-3 py-2 flex items-center justify-between gap-3 bg-white/40 border border-dashed border-ink/20 cursor-not-allowed'
                    }
                  >
                    <div className="min-w-0 flex flex-col">
                      <span
                        className={`font-label text-label-md truncate ${
                          isAvailable ? 'text-ink' : 'text-muted'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="font-code text-code-sm text-muted truncate">
                        {item.categoryTitle} / {item.groupTitle}
                      </span>
                    </div>
                    {isAvailable ? (
                      <ArrowRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-150 ${
                          isActive ? 'text-cobalt-text translate-x-0.5' : 'text-muted'
                        }`}
                      />
                    ) : (
                      <Tag tone="neutral" size="sm" className="shrink-0">
                        Soon
                      </Tag>
                    )}
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="px-3 py-4 text-center flex flex-col gap-1">
              <p className="font-label text-label-md text-ink">
                No matching topics
              </p>
              <p className="font-body text-body-sm text-muted">
                Try searching for array, stack, sorting, or BFS.
              </p>
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}
