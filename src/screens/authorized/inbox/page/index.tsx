// pages/InboxPage.tsx
import type { ThreadID, ThreadItem } from '@/services/chat/types';
import type { RootState } from '@/services/store';
import { MessageSquare } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { ThreadList } from '../components/thread';
import { ThreadDetail } from '../components/thread.detail';

const selectThreadById = (s: RootState, id?: ThreadID): ThreadItem | undefined => {
  if (!id) return undefined;
  const st = s.chat?.threads;
  return st ? (st.entities[id] as ThreadItem | undefined) : undefined;
};

const InboxPage = () => {
  const [activeThreadId, setActiveThreadId] = useState<ThreadID | undefined>(undefined);
  const activeThread = useSelector((s: RootState) => selectThreadById(s, activeThreadId));

  const rightPane = useMemo(() => {
    if (!activeThreadId) {
      return (
        <div className="flex flex-col items-center justify-center h-full w-full text-neutral-500 space-y-3">
          <MessageSquare className="w-34 h-34 opacity-40" />
          <div className="text-lg font-medium">Select a conversation</div>
        </div>
      );
    }
    if (!activeThread) {
      return (
        <div className="flex flex-col items-center justify-center h-full w-full text-neutral-500 space-y-3">
          <div className="text-lg">Loading conversation…</div>
        </div>
      );
    }
    return <ThreadDetail threadId={activeThreadId} />;
  }, [activeThreadId, activeThread]);

  return (
    <div className="h-full flex">
      {/* Left panel: thread list */}
      <aside className="w-80 border-r border-base-300 bg-base-100">
        <ThreadList activeThreadId={activeThreadId} onSelect={setActiveThreadId} />
      </aside>

      {/* Right panel: thread detail */}
      <main className="flex-1 flex items-stretch justify-stretch">{rightPane}</main>
    </div>
  );
};

export default InboxPage;
