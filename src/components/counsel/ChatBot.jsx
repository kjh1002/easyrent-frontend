import React, { useEffect, useRef, useState } from 'react'
import brand from '@brand'

import chatbotIcon from '@img/my/chatbotIcon.svg'
import chatbotImg from '@img/my/chatbotImg.svg'
import sendIcon from '@img/my/sendIcon.svg'
import refreshWhiteIcon from '@img/my/refreshWhiteIcon.svg'
import cancelWhiteIcon from '@img/my/cancelWhiteIcon.svg'

import '../../styles/counsel/ChatBot.css'

import { GREETING, SUGGESTIONS, getTime, getBotReply } from '../../js/funtions/chatbot'
import usePreSettlementEnabled from '../../js/hooks/usePreSettlementEnabled'
import { useKoreanInput } from '../../js/hooks/useKoreanInput'

export default function ChatBot() {
  const preSettlementEnabled = usePreSettlementEnabled()
  const [isOpen, setIsOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [messages, setMessages] = useState([])
  const inputField = useKoreanInput('')
  const input = inputField.value
  const setInput = inputField.setValue
  const [isLoading, setIsLoading] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isResetting, setIsResetting] = useState(false)
  const chatbotRef = useRef(null)
  const buttonRef = useRef(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  useEffect(() => {
    if (!isOpen || isClosing) return

    const handleClickOutside = (e) => {
      if (
        chatbotRef.current && !chatbotRef.current.contains(e.target) &&
        buttonRef.current && !buttonRef.current.contains(e.target)
      ) {
        handleClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, isClosing])

  const handleOpen = () => {
    setIsOpen(true)
    setIsClosing(false)
    if (messages.length === 0) {
      setMessages([{ type: 'bot', text: GREETING, time: getTime() }])
    }
  }

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsOpen(false)
      setIsClosing(false)
    }, 300)
  }

  const handleReset = () => {
    setIsRefreshing(true)
    setIsResetting(true)
    setInput('')
    setIsLoading(false)
    setTimeout(() => {
      setMessages([{ type: 'bot', text: GREETING, time: getTime() }])
      setIsResetting(false)
      setIsRefreshing(false)
    }, 300)
  }

  const sendMessage = (text) => {
    if (!text.trim() || isLoading) return

    const userMsg = { type: 'user', text: text.trim(), time: getTime() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    setTimeout(() => {
      const botMsg = { type: 'bot', text: getBotReply(text, preSettlementEnabled), time: getTime() }
      setMessages((prev) => [...prev, botMsg])
      setIsLoading(false)
    }, 800)
  }

  const handleSend = () => {
    sendMessage(input)
  }

  const handleKeyDown = (e) => {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSend()
    }
  }

  const handleChipClick = (chip) => {
    sendMessage(chip)
  }

  return (
    <>
      <button
        ref={buttonRef}
        className='chatbot-button'
        type='button'
        aria-label='AI 고객센터 열기'
        aria-expanded={isOpen}
        onClick={handleOpen}
      >
        <img src={chatbotIcon} alt="" />
      </button>
      {isOpen && (
        <div ref={chatbotRef} className={`chatbot ${isClosing ? 'chatbot--closing' : 'chatbot--opening'}`}>
          <div className='chatbot-header'>
            <div className='header-info'>
              <p className='info-title'>{brand.shortName} AI 챗봇</p>
              <div className='info-status'>
                <div className='status-dot'></div>
                <p className='status-text'>온라인</p>
              </div>
            </div>
            <div className='header-actions'>
              <img className={`actions-refresh${isRefreshing ? ' actions-refresh--spin' : ''}`} src={refreshWhiteIcon} alt="" onClick={handleReset} />
              <img className='actions-close' src={cancelWhiteIcon} alt="" onClick={handleClose} />
            </div>
          </div>

          <div className={`chatbot-messages${isResetting ? ' chatbot-messages--resetting' : ''}`}>

            <div className='messages-info'>
              <div className='info-section'>
                <p className='info-text'>챗봇 상담을 시작했어요</p>
              </div>
            </div>

            {messages.map((msg, idx) =>
              msg.type === 'bot' ? (
                <div className='messages-bot' key={idx}>
                  <img className='bot-icon' src={chatbotImg} alt="" />
                  <div className='bot-section'>
                    <div className='bot-bubble'>
                      <p className='bubble-text'>{msg.text}</p>
                    </div>
                    <span className='bot-time'>{msg.time}</span>
                  </div>
                </div>
              ) : (
                <div className='messages-user' key={idx}>
                  <span className='user-time'>{msg.time}</span>
                  <div className='user-bubble'>
                    <p className='bubble-text'>{msg.text}</p>
                  </div>
                </div>
              )
            )}

            {isLoading && (
              <div className='messages-bot'>
                <img className='bot-icon' src={chatbotImg} alt="" />
                <div className='bot-section'>
                  <div className='bot-bubble loading'>
                    <div className='bubble-dot'></div>
                    <div className='bubble-dot'></div>
                    <div className='bubble-dot'></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          <div className='chatbot-input'>
            <div className='input-suggestions'>
              {SUGGESTIONS.map((chip) => (
                <button
                  className='suggestions-chip'
                  key={chip}
                  onClick={() => handleChipClick(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>
            <div className='input-section'>
              <input
                type='text'
                className='input-field'
                placeholder='궁금한 점을 입력해주세요'
                value={input}
                onChange={inputField.onChange}
                onCompositionStart={inputField.onCompositionStart}
                onCompositionEnd={inputField.onCompositionEnd}
                onBlur={inputField.onBlur}
                onKeyDown={handleKeyDown}
              />
              <img className='input-send' src={sendIcon} alt="" onClick={handleSend} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
