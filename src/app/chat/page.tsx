'use client';

import React, { useState, ChangeEvent, KeyboardEvent, useEffect, useRef, use } from "react";
import { io } from 'socket.io-client';

interface Message {
    messageId: number,
    message: string
    senderId: string
    dateTime: string
}

export default function Chat() {

    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [socket, setSocket] = useState(null);

    const addMessage = () => {
        if (message === '') return;
        let currentMessage = {
            message: message,
            senderId: 'test',
            roomId: 'test',
        };
        socket.emit('chit', currentMessage);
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

    const connectToSocket = () => {
        const socket = io('http://localhost:80/chat', {
            transports: ['websocket'],
        });
        setSocket(socket);
        socket.emit('join', { roomId: 'test' });

        socket.on('connect', () => {
            console.log('Connected to socket server');
        });

        socket.on('connect_error', (err) => {
            console.error('connection error:', err.message);
        });

        socket.on('chat', (data) => {
            console.log('Received message:', data);
            console.log('Current messages:', messages);
            setMessages(prevMessages => [...prevMessages, data]);
        });
    }

    useEffect(() => {
        connectToSocket();
    }, []);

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