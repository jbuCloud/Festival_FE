// src/components_Neon/common/DeptScoreChart.jsx
import React, { useMemo } from "react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip
} from "recharts";
import { getRanking } from '../../../utils/storage';

/**
 * 학과별 누적 점수 막대 차트
 * props:
 *  - gameKey: 'tts' | 'dadjoke' | '2048' | 'balance' | 'quiz' | 'croc' | 'all'
 *  - limit:   최대 학과 수 (내림차순 상위 N)
 */
export default function DeptScoreChart({ gameKey = "all", limit = 8 }) {
  // 랭킹 데이터 모으기 (localStorage 기반)
  const list = useMemo(() => {
    const keys = gameKey === "all"
      ? ["tts", "dadjoke", "2048", "balance", "quiz", "croc"]
      : [gameKey];
    return keys.flatMap(k => getRanking(k) || []);
  }, [gameKey]);

  // 학과별 합산
  const data = useMemo(() => {
    const agg = new Map();
    for (const r of list) {
      const dept = (r.dept || r.major || "미상").trim() || "미상";
      const score = Number(r.score || 0);
      agg.set(dept, (agg.get(dept) || 0) + score);
    }
    // { name, total } 형태로 변환 → 상위 limit만
    return Array.from(agg.entries())
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);
  }, [list, limit]);

  if (!data.length) {
    return (
      <div style={{opacity:.8, fontSize:12, textAlign:"center", padding:"12px 0"}}>
        학과별 점수 데이터가 없습니다.
      </div>
    );
  }

  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
        >
          <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: "rgba(255,255,255,.75)", fontSize: 12 }}
            axisLine={{ stroke: "rgba(255,255,255,.15)" }}
            tickLine={{ stroke: "rgba(255,255,255,.15)" }}
          />
          <YAxis
            tick={{ fill: "rgba(255,255,255,.75)", fontSize: 12 }}
            axisLine={{ stroke: "rgba(255,255,255,.15)" }}
            tickLine={{ stroke: "rgba(255,255,255,.15)" }}
          />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,.04)" }}
            contentStyle={{
              background: "rgba(10,12,20,.92)",
              border: "1px solid rgba(255,255,255,.12)",
              borderRadius: 12,
              color: "#e9faff",
              fontSize: 12
            }}
          />
          {/* 네온 느낌의 듀얼 바(메인 + 은은한 내부빛) */}
          <Bar dataKey="total" fill="#00ff9c" radius={[8,8,0,0]} />
          <Bar dataKey="total" fill="rgba(138,43,226,.35)" radius={[8,8,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}