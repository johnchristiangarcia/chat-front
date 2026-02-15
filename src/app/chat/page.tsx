'use client';

import React, { useState, ChangeEvent, KeyboardEvent, useEffect, useRef } from "react";

interface Message {
    messageId: number,
    message: string
    senderId: string
    roomId: string
    dateTime: string
}

export default function Chat() {

    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const addMessage = () => {
        if (message === '') return;
        let id = messages.length;
        let currentMessage = {
            messageId: id,
            message: message,
            senderId: 'test',
            roomId: 'test',
            dateTime: ''
        };
        setMessages([...messages, currentMessage]);
        setMessage('');
    }

    const handleMessageChange = (e: ChangeEvent<HTMLInputElement>) => {
        setMessage(e.target.value);
    };

    const addMessageOnEnter = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            addMessage();
        }
    }

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);


    return <div className="body">
                <div className="header">
                    UChat - Talk to a Stranger
                </div>

                <div className="container">

                    <div className="sidebar">
                        <button className="btn-start">Start</button>
                        <button className="btn-next">Next</button>
                        <button className="btn-stop">Stop</button>
                    </div>

                    <div className="chat-area">

                        <div className="status">
                            Status: Disconnected
                        </div>

                        <div className="messages">
                            <div className="message stranger">
                                Hello! 👋
                            </div>

                            <div className="message you">
                                Hi there!
                            </div>
                            {messages.map((message) => {
                                return (
                                    <React.Fragment key={message.messageId}>
                                            <div className={message.senderId === 'test' ? 'message you' : 'message stranger'}>
                                                {message.message}
                                            </div>
                                    </React.Fragment>
                                )
                            })}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="input-area">
                            <input type="text" value={message} onChange={handleMessageChange} onKeyDown={addMessageOnEnter} placeholder="Type your message..." />
                            <button onClick={addMessage}>Send</button>
                        </div>

                    </div>
                </div>
            </div>
}