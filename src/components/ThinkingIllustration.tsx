import "./thinking-illustration.css";

export function ThinkingIllustration() {
  return (
    <svg
      className="faq-thinker"
      viewBox="0 0 380 250"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="faq-thinker-backdrop"
          x1="114"
          y1="39"
          x2="271"
          y2="208"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#a6edd3" />
          <stop offset="1" stopColor="#e5f5ca" />
        </linearGradient>
      </defs>
      <path
        d="M63 131C62 77 123 46 189 45C262 44 321 73 314 138C308 199 252 222 187 220C124 218 64 196 63 131Z"
        fill="url(#faq-thinker-backdrop)"
      />
      <path
        className="faq-orbit"
        d="M68 158C24 116 97 57 204 50C299 44 353 80 325 125C302 163 246 188 202 190"
        stroke="#00846f"
        strokeOpacity=".4"
        strokeWidth="1.5"
        strokeDasharray="3 7"
        strokeLinecap="round"
      />
      <ellipse cx="199" cy="221" rx="89" ry="10" fill="#00614e" opacity=".12" />

      <g
        stroke="#123b32"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="faq-person">
          <path
            d="M113 216C116 185 135 166 168 157L198 151C221 150 253 168 266 188L287 218C242 235 159 232 113 216Z"
            fill="#20a38b"
          />
          <path
            d="M168 144L167 162Q176 183 195 175Q207 170 209 157L203 137"
            fill="#e4a581"
          />
          <path
            d="M156 163Q174 194 193 186Q210 183 222 163M133 220L141 197M261 221L250 203"
            stroke="#07574a"
          />
          <path d="M219 190L230 197L244 185" stroke="#b7f4d8" />
          <g className="faq-head">
            <path
              d="M137 101C125 61 162 45 191 51C225 57 233 77 230 108L217 122L146 120Z"
              fill="#143a33"
            />
            <path
              d="M149 110C138 100 133 116 144 123L152 125C158 147 173 157 191 154C212 151 222 133 221 111L217 78L198 70L153 82Z"
              fill="#f3ba95"
            />
            <path
              d="M144 104C149 91 157 96 162 81C174 86 198 82 203 74C209 90 218 96 222 106C230 82 220 58 196 56C179 48 157 53 145 67C134 79 138 96 144 104Z"
              fill="#143a33"
            />
            <path d="M156 76C164 63 180 60 190 63" stroke="#4d776a" />
            <path d="M160 103Q168 96 176 100" />
            <path className="faq-brow" d="M195 100Q205 91 214 98" />
            <g className="faq-eyes" fill="#123b32" stroke="none">
              <ellipse cx="171" cy="111" rx="2.6" ry="4" />
              <ellipse cx="205" cy="109" rx="2.6" ry="4" />
            </g>
            <path d="M188 113L185 122L190 123M176 137Q185 130 194 134" />
            <path d="M156 124L161 127M212 120L216 117" stroke="#d38168" />
          </g>
          <g className="faq-hand">
            <path
              d="M229 216L197 173L177 153Q173 148 177 145Q179 143 183 147L191 151L184 139Q182 135 186 134Q189 133 192 137L199 148Q207 147 211 157L220 173L252 205"
              fill="#f3ba95"
            />
            <path
              d="M216 180Q222 174 228 175L259 203C262 213 253 224 240 225Q230 225 224 215L202 193Q206 185 216 180Z"
              fill="#00846f"
            />
          </g>
        </g>
        <g className="faq-bubble">
          <path
            d="M274 37H324Q336 37 336 49V89Q336 101 324 101H295L276 113L280 101H274Q262 101 262 89V49Q262 37 274 37Z"
            fill="#f9fff8"
          />
          <path
            d="M291 61C292 54 309 52 310 62C311 69 299 70 300 77M300 86H300.1"
            stroke="#00846f"
            strokeWidth="4.5"
          />
        </g>
        <g className="faq-question" stroke="#00846f">
          <path
            d="M70 83Q67 74 76 72Q86 70 86 77Q86 81 82 86Q80 88 82 92M86 99H86.1"
            strokeWidth="3.7"
          />
          <path
            d="M104 58V70M98 64H110M321 147V161M314 154H328"
            strokeWidth="2.5"
          />
        </g>
      </g>
    </svg>
  );
}
