// pages/InboxPage.tsx
import type { ThreadID, ThreadItem } from '@/services/chat/types';
import type { RootState } from '@/services/store';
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
      return <div className="text-neutral-500">Select a conversation</div>;
    }
    if (!activeThread) {
      return <div className="text-neutral-500">Loading conversation…</div>;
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
