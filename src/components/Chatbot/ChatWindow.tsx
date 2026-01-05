import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import DynamicsLogo from "../../assets/Dynamics.png";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

type ChatWindowProps = {
  onRequestClose: () => void;
  closing?: boolean;
  isVisible?: boolean;
};

type Message = {
  sender: "user" | "bot";
  text: string;
  chartType?: string | null;
  data?: any;
  insights?: string | null;
  sqlQuery?: string | null;
};

const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#3b82f6"];

export default function ChatWindow({ onRequestClose, closing = false, isVisible = true }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [registeredFlow, setRegisteredFlow] = useState<boolean | null>(null);

  const [input, setInput] = useState("");
  const sessionIdRef = useRef<string | null>(null);

  // ✅ Load config & session_id when ChatWindow mounts
  useEffect(() => {
    const saved = localStorage.getItem("chat_session");
    if (saved) {
      sessionIdRef.current = saved;
    }

    const initConfigAndGreeting = async () => {
      try {
        const res = await fetch("http://localhost:8000/config");
        const data = await res.json();
        const isRegistered = typeof data.registeredFlow === "boolean" ? data.registeredFlow : true;
        setRegisteredFlow(isRegistered);

        const greeting = isRegistered
          ? "Hello, Mr.Tao 👋\nWelcome back to Dynamic CCTV.\nI’m Cafan, your smart assistant — How can I assist you today?"
          : "Hello 👋\nWelcome to Dynamic CCTV.\nI’m Cafan, your virtual sales assistant.\nTell me what you’re looking for — and I’ll guide you to the right solution.";

        setMessages([{ sender: "bot", text: greeting }]);
      } catch (e) {
        console.error("Failed to load config, defaulting to registered flow:", e);
        setRegisteredFlow(true);
        setMessages([{ sender: "bot", text: "Hi! How can I help you today?" }]);
      }
    };

    void initConfigAndGreeting();
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // add user message to UI
    setMessages((prev) => [...prev, { sender: "user", text: input }]);

    const userMessage = input;
    setInput("");

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          session_id: sessionIdRef.current, 
          message: userMessage
        })
      });

      const data = await response.json();

      // ✅ Save session ID permanently
      sessionIdRef.current = data.session_id;
      localStorage.setItem("chat_session", data.session_id);

      // Debug: Log insights to console
      console.log("📊 Response data:", {
        hasChartType: !!data.chartType,
        hasData: !!data.data,
        hasInsights: !!data.insights,
        hasSqlQuery: !!data.sqlQuery,
        insightsPreview: data.insights?.substring(0, 100)
      });

      // add bot message with all 4-stage response data
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: data.reply,
          chartType: data.chartType || null,
          data: data.data || null,
          insights: data.insights || null,
          sqlQuery: data.sqlQuery || null
        }
      ]);

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠ Backend unreachable", chartType: null, data: null }
      ]);
    }
  };

  // Helper function to render text with clickable links
  const renderMessageText = (text: string) => {
    // Regex to match URLs (http://, https://, or www.)
    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;
    const parts: string[] = [];
    let lastIndex = 0;
    let match;
    
    // Reset regex lastIndex
    urlRegex.lastIndex = 0;
    
    // Find all URL matches
    while ((match = urlRegex.exec(text)) !== null) {
      // Add text before the match
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }
      // Add the matched URL
      parts.push(match[0]);
      lastIndex = match.index + match[0].length;
    }
    
    // Add remaining text after last match
    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }
    
    // If no URLs found, return text as-is
    if (parts.length === 0) {
      return <span>{text}</span>;
    }
    
    return parts.map((part, index) => {
      // Check if this part is a URL (starts with http://, https://, or www.)
      const isUrl = /^(https?:\/\/|www\.)/i.test(part);
      if (isUrl) {
        // Ensure URL has protocol
        const href = part.startsWith('http') ? part : `https://${part}`;
        return (
          <a
            key={index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 underline break-all"
          >
            {part}
          </a>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  // Render chart component based on chartType
  const renderChart = (chartType: string, data: any) => {
    if (!data) return null;

    switch (chartType) {
      case "order_summary":
        // First try to use pre-calculated statusBreakdown
        let pieData;
        if (data.statusBreakdown) {
          pieData = Object.entries(data.statusBreakdown).map(([name, value]) => ({
            name,
            value: Number(value)
          }));
        } else if (data.orders && Array.isArray(data.orders)) {
          // Otherwise, calculate from orders array
          const statusCounts: Record<string, number> = {};
          data.orders.forEach((order: any) => {
            const status = order.status || "Unknown";
            statusCounts[status] = (statusCounts[status] || 0) + 1;
          });
          pieData = Object.entries(statusCounts).map(([name, value]) => ({
            name,
            value: Number(value)
          }));
        }
        
        if (pieData && pieData.length > 0) {
          return (
            <div className="mt-3 w-full">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          );
        }
        break;

      case "product_summary":
        if (data.total !== undefined) {
          const summaryData = [
            { name: "In Stock", value: data.inStock || 0 },
            { name: "Out of Stock", value: data.outOfStock || 0 }
          ];
          return (
            <div className="mt-3 w-full">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={summaryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {summaryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          );
        }
        break;

      case "stock_alerts":
        if (data.lowStock && data.outOfStock) {
          const alertData = [
            { name: "Low Stock", value: data.lowStockCount || 0 },
            { name: "Out of Stock", value: data.outOfStockCount || 0 }
          ];
          return (
            <div className="mt-3 w-full">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={alertData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          );
        }
        break;

      case "product_search":
        if (data.products && Array.isArray(data.products) && data.products.length > 0) {
          // Show top 5 products by price
          const topProducts = data.products
            .slice(0, 5)
            .map((p: any) => ({
              name: p.name?.substring(0, 20) || p.sku || "Product",
              price: p.unit_price || 0,
              stock: p.stock_available || 0
            }));

          return (
            <div className="mt-3 w-full">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={topProducts}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                  <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                  <Tooltip />
                  <Bar yAxisId="left" dataKey="price" fill="#6366f1" name="Price (£)" />
                  <Bar yAxisId="right" dataKey="stock" fill="#10b981" name="Stock" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          );
        }
        break;

      case "stock_check":
        if (data.warehouses && Array.isArray(data.warehouses)) {
          const warehouseData = data.warehouses.map((w: any) => ({
            warehouse: w.warehouse_code || "Unknown",
            stock: w.free_stock || 0
          }));
          return (
            <div className="mt-3 w-full">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={warehouseData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="warehouse" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="stock" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          );
        }
        break;

      case "order_status":
        // For single order, show status breakdown if available
        if (data.statusBreakdown) {
          const pieData = Object.entries(data.statusBreakdown).map(([name, value]) => ({
            name,
            value: Number(value)
          }));
          return (
            <div className="mt-3 w-full">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          );
        } else if (data.orders && Array.isArray(data.orders) && data.orders.length > 0) {
          // Show order details as a simple status indicator
          const order = data.orders[0];
          const statusColors: Record<string, string> = {
            "Shipped": "#10b981",
            "Pending": "#f59e0b",
            "Cancelled": "#ef4444",
            "Processing": "#3b82f6"
          };
          return (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: statusColors[order.status] || "#gray" }}
                ></div>
                <span className="font-semibold">Status: {order.status}</span>
              </div>
            </div>
          );
        }
        break;

      default:
        return null;
    }
    return null;
  };

  return (
    <>
      <style>{`
        .chat-messages-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .chat-messages-scroll::-webkit-scrollbar-track {
          background: #f3f4f6;
          border-radius: 4px;
        }
        .chat-messages-scroll::-webkit-scrollbar-thumb {
          background: #D12229;
          border-radius: 4px;
        }
        .chat-messages-scroll::-webkit-scrollbar-thumb:hover {
          background: #b01e24;
        }
        .chat-messages-scroll {
          scrollbar-width: thin;
          scrollbar-color: #D12229 #f3f4f6;
        }
      `}</style>
      <div
        className={`w-[500px] h-[600px] bg-white rounded-t-3xl shadow-2xl z-50 flex flex-col border border-gray-200 origin-bottom-right
        ${closing ? "animate-pop-out" : isVisible ? "animate-pop-in" : "hidden"}`}
      >

        {/* Header */}
      <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center text-white rounded-t-3xl" style={{ backgroundColor: '#D12229' }}>
        <h2 className="font-semibold">DYNAMIC CCTV Chatbot</h2>
        <button onClick={onRequestClose} className="text-white">
          <ChevronDown size={24} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50 chat-messages-scroll">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-2 ${
              msg.sender === "user"
                ? "justify-end items-end"
                : "justify-start items-start"
            }`}
          >
            {msg.sender === "bot" && (
              <div
                className="w-8 h-8 flex-none rounded-full flex items-center justify-center overflow-hidden bg-transparent"
              >
                <img
                  src={DynamicsLogo}
                  alt="Chatbot"
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <div
              className={`px-4 py-2 rounded-2xl text-sm whitespace-pre-line ${
                msg.sender === "user"
                  ? "text-white rounded-br-none max-w-[85%]"
                  : "bg-white text-gray-800 border rounded-2xl rounded-tl-none max-w-full"
              }`}
              style={msg.sender === "user" ? { backgroundColor: "#D12229" } : {}}
            >
              {msg.sender === "bot" ? renderMessageText(msg.text) : msg.text}
                      {msg.sender === "bot" && (
                <>
                  {/* Stage 2: Chart/Graphical Visualization */}
                  {msg.chartType && msg.data && (
                    <div className="mt-2 border-t pt-2">
                      {renderChart(msg.chartType, msg.data)}
                    </div>
                  )}
                  
                  {/* Stage 3: Key Insights */}
                  {msg.insights && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <h4 className="font-semibold text-blue-800">Key Insights</h4>
                      </div>
                      <div className="text-sm text-blue-900 whitespace-pre-line leading-relaxed">
                        {msg.insights}
                      </div>
                    </div>
                  )}
                  
                  {/* Stage 4: SQL Query */}
                  {msg.sqlQuery && (
                    <div className="mt-3">
                      <details className="bg-gray-800 text-gray-100 rounded-lg overflow-hidden">
                        <summary className="px-4 py-2 cursor-pointer hover:bg-gray-700 flex items-center gap-2 font-medium">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          View SQL Query
                        </summary>
                        <div className="px-4 py-3 bg-gray-900 border-t border-gray-700">
                          <pre className="text-xs font-mono text-gray-300 whitespace-pre-wrap overflow-x-auto">
                            {msg.sqlQuery}
                          </pre>
                        </div>
                      </details>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-4 border-t bg-white flex gap-2">
        <input
          className="flex-1 px-4 py-2 border rounded-xl focus:outline-none bg-gray-50"
          placeholder="Message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          onFocus={(e) => {
            e.target.style.borderColor = '#D12229';
            e.target.style.boxShadow = '0 0 0 2px rgba(209, 34, 41, 0.2)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e5e7eb';
            e.target.style.boxShadow = 'none';
          }}
        />
        <button
          onClick={sendMessage}
          className="px-5 py-2 text-white rounded-xl transition-colors"
          style={{ backgroundColor: '#D12229' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#b01e24'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#D12229'}
        >
          Send
        </button>
      </div>
    </div>
    </>
  );
}
