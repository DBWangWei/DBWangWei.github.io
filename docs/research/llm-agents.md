# Large Language Models and Agents

/// html | div.llm-project

<p class="llm-lead">This body of work studies large language models and the agents built on them: when an agent should act, repair, or ask; whether a model follows nested constraints; how it is tuned, distilled, and fed data; and how a large model is used beyond text.</p>

<section class="llm-direction">
<h2>Language agents</h2>
<div class="llm-schematic">
<svg class="llm-wide" viewBox="0 0 720 248" role="img" aria-label="A user request enters a language agent, which can repair a failure, ask when uncertain, expose an editable numeric score, or certify a judgment.">
  <defs>
    <marker id="arr-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e86c1"></path>
    </marker>
  </defs>
  <rect x="250" y="8" width="220" height="40" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="360" y="33" text-anchor="middle" font-size="16" font-weight="600" fill="#2c3e50">User request</text>
  <line x1="360" y1="48" x2="360" y2="64" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a)"></line>
  <rect x="210" y="68" width="300" height="48" rx="6" fill="#1f5f8b" stroke="#1f5f8b"></rect>
  <text x="360" y="98" text-anchor="middle" font-size="17" font-weight="600" fill="#ffffff">Language agent</text>
  <line x1="360" y1="116" x2="360" y2="140" stroke="#2e86c1" stroke-width="1.6"></line>
  <line x1="96" y1="140" x2="624" y2="140" stroke="#2e86c1" stroke-width="1.6"></line>
  <line x1="96" y1="140" x2="96" y2="158" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a)"></line>
  <line x1="272" y1="140" x2="272" y2="158" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a)"></line>
  <line x1="448" y1="140" x2="448" y2="158" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a)"></line>
  <line x1="624" y1="140" x2="624" y2="158" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a)"></line>
  <rect x="18" y="162" width="156" height="70" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="96" y="190" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Repair</text>
  <text x="96" y="210" text-anchor="middle" font-size="13" fill="#5d6d7e">attribute, then fix</text>
  <rect x="194" y="162" width="156" height="70" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="272" y="190" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Clarify</text>
  <text x="272" y="210" text-anchor="middle" font-size="13" fill="#5d6d7e">when uncertain</text>
  <rect x="370" y="162" width="156" height="70" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="448" y="190" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Edit</text>
  <text x="448" y="210" text-anchor="middle" font-size="13" fill="#5d6d7e">a numeric score</text>
  <rect x="546" y="162" width="156" height="70" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="624" y="190" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Certify</text>
  <text x="624" y="210" text-anchor="middle" font-size="13" fill="#5d6d7e">the judgment</text>
</svg>
<svg class="llm-narrow" viewBox="0 0 360 400" role="img" aria-label="A user request enters a language agent, which can repair a failure, ask when uncertain, expose an editable numeric score, or certify a judgment.">
  <defs>
    <marker id="arr-a-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e86c1"></path>
    </marker>
  </defs>
  <rect x="70" y="4" width="220" height="36" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="180" y="27" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">User request</text>
  <line x1="180" y1="40" x2="180" y2="54" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a-n)"></line>
  <rect x="30" y="58" width="300" height="42" rx="6" fill="#1f5f8b"></rect>
  <text x="180" y="84" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Language agent</text>
  <line x1="180" y1="100" x2="180" y2="118" stroke="#2e86c1" stroke-width="1.6"></line>
  <line x1="28" y1="118" x2="180" y2="118" stroke="#2e86c1" stroke-width="1.6"></line>
  <line x1="28" y1="118" x2="28" y2="350" stroke="#2e86c1" stroke-width="1.6"></line>
  <line x1="28" y1="146" x2="44" y2="146" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a-n)"></line>
  <line x1="28" y1="214" x2="44" y2="214" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a-n)"></line>
  <line x1="28" y1="282" x2="44" y2="282" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a-n)"></line>
  <line x1="28" y1="350" x2="44" y2="350" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-a-n)"></line>
  <rect x="48" y="122" width="292" height="48" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="194" y="142" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Repair</text>
  <text x="194" y="160" text-anchor="middle" font-size="13" fill="#5d6d7e">attribute, then fix</text>
  <rect x="48" y="190" width="292" height="48" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="194" y="210" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Clarify</text>
  <text x="194" y="228" text-anchor="middle" font-size="13" fill="#5d6d7e">when uncertain</text>
  <rect x="48" y="258" width="292" height="48" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="194" y="278" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Edit</text>
  <text x="194" y="296" text-anchor="middle" font-size="13" fill="#5d6d7e">a numeric score</text>
  <rect x="48" y="326" width="292" height="48" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="194" y="346" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Certify</text>
  <text x="194" y="364" text-anchor="middle" font-size="13" fill="#5d6d7e">the judgment</text>
</svg>
</div>
<p class="llm-claim">An agent should be able to repair a failed step, ask when the request is unclear, expose a decision a person can edit, and stand behind a judgment with a certificate.</p>
<ul class="llm-papers llm-papers-split">
  <li>
    <span class="llm-kind">Repair</span>
    <span><span class="pub-title">RESKILL: Explicit Failure Attribution and Structured Repair for Interactive Language Agents</span>, <span class="pub-authors">Mengyi Deng, Xin Li, Duyi Pan, Zilin Wang, Zhiwei Li, Zhijiang Guo, and Wei Wang</span>. <span class="pub-venue">EMNLP</span>, 2026.</span>
  </li>
  <li>
    <span class="llm-kind">Clarify</span>
    <span><span class="pub-title">Uncertainty-Aware Clarification in LLM Agents with Information Gain</span>, <span class="pub-authors">Mengyi Deng, Zhiwei Li, Xin Li, Tingyu Zhu, Ying Zhao, Zhijiang Guo, and Wei Wang</span>. <span class="pub-venue">ICML</span>, 2026.</span>
  </li>
  <li>
    <span class="llm-kind">Edit</span>
    <span><span class="pub-title">IDEA: An Interpretable and Editable Decision-Making Framework for LLMs via Verbal-to-Numeric Calibration</span>, <span class="pub-authors">Yanji He, Yuxin Jiang, Yiwen Wu, Bo Huang, Jiaheng Wei, and Wei Wang</span>. <span class="pub-venue">ACL Findings</span>, 2026.</span>
  </li>
  <li>
    <span class="llm-kind">Certify</span>
    <span><span class="pub-title">Hidden Confidence: Certified LLM Judgment via Adaptive Representation Search</span>, <span class="pub-authors">Yanji He, Tao Zhong, and Wei Wang</span>. <span class="pub-venue">AAAI</span>, 2027. <span class="pub-links"><a class="pub-link" href="https://openreview.net/forum?id=imHe7TNqcy">Link</a></span></span>
  </li>
</ul>
</section>

<section class="llm-direction">
<h2>Following instructions and constraints</h2>
<div class="llm-schematic">
<svg class="llm-wide" viewBox="0 0 720 220" role="img" aria-label="A long document contains a section constraint, a paragraph constraint, and a span constraint. A language model is checked at each level.">
  <defs>
    <marker id="arr-c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e86c1"></path>
    </marker>
  </defs>
  <rect x="12" y="14" width="268" height="192" rx="6" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="146" y="36" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Long document</text>
  <rect x="28" y="48" width="236" height="146" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="146" y="68" text-anchor="middle" font-size="13" font-weight="600" fill="#2c3e50">Section constraint</text>
  <rect x="44" y="80" width="204" height="102" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="146" y="100" text-anchor="middle" font-size="13" font-weight="600" fill="#2c3e50">Paragraph constraint</text>
  <rect x="60" y="114" width="172" height="54" rx="5" fill="#e8f3fb" stroke="#1f5f8b" stroke-width="1.6"></rect>
  <text x="146" y="146" text-anchor="middle" font-size="13" font-weight="600" fill="#1f5f8b">Span constraint</text>
  <line x1="280" y1="110" x2="324" y2="110" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-c)"></line>
  <rect x="328" y="82" width="100" height="56" rx="6" fill="#1f5f8b"></rect>
  <text x="378" y="115" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">LLM</text>
  <line x1="428" y1="110" x2="468" y2="110" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-c)"></line>
  <rect x="472" y="36" width="232" height="148" rx="6" fill="#ffffff" stroke="#c5d9e8" stroke-width="1.4"></rect>
  <text x="588" y="62" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Check each level</text>
  <rect x="492" y="80" width="14" height="14" rx="2" fill="#ffffff" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="516" y="92" font-size="14" fill="#2c3e50">Section</text>
  <rect x="492" y="110" width="14" height="14" rx="2" fill="#ffffff" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="516" y="122" font-size="14" fill="#2c3e50">Paragraph</text>
  <rect x="492" y="140" width="14" height="14" rx="2" fill="#ffffff" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="516" y="152" font-size="14" fill="#2c3e50">Span</text>
</svg>
<svg class="llm-narrow" viewBox="0 0 360 430" role="img" aria-label="A long document contains a section constraint, a paragraph constraint, and a span constraint. A language model is checked at each level.">
  <defs>
    <marker id="arr-c-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e86c1"></path>
    </marker>
  </defs>
  <rect x="16" y="6" width="328" height="196" rx="6" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="180" y="28" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Long document</text>
  <rect x="32" y="40" width="296" height="150" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="180" y="60" text-anchor="middle" font-size="13" font-weight="600" fill="#2c3e50">Section constraint</text>
  <rect x="48" y="72" width="264" height="106" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="180" y="92" text-anchor="middle" font-size="13" font-weight="600" fill="#2c3e50">Paragraph constraint</text>
  <rect x="64" y="104" width="232" height="58" rx="5" fill="#e8f3fb" stroke="#1f5f8b" stroke-width="1.6"></rect>
  <text x="180" y="138" text-anchor="middle" font-size="13" font-weight="600" fill="#1f5f8b">Span constraint</text>
  <line x1="180" y1="202" x2="180" y2="222" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-c-n)"></line>
  <rect x="110" y="226" width="140" height="40" rx="6" fill="#1f5f8b"></rect>
  <text x="180" y="251" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">LLM</text>
  <line x1="180" y1="266" x2="180" y2="286" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-c-n)"></line>
  <rect x="70" y="290" width="220" height="124" rx="6" fill="#ffffff" stroke="#c5d9e8" stroke-width="1.4"></rect>
  <text x="180" y="314" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Check each level</text>
  <rect x="96" y="330" width="14" height="14" rx="2" fill="#ffffff" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="120" y="342" font-size="14" fill="#2c3e50">Section</text>
  <rect x="96" y="356" width="14" height="14" rx="2" fill="#ffffff" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="120" y="368" font-size="14" fill="#2c3e50">Paragraph</text>
  <rect x="96" y="382" width="14" height="14" rx="2" fill="#ffffff" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="120" y="394" font-size="14" fill="#2c3e50">Span</text>
</svg>
</div>
<p class="llm-claim">The question is whether a model follows fine-grained constraints that sit inside one another in a long document.</p>
<ul class="llm-papers">
  <li>
    <span class="pub-title">DocFollow: A Hierarchical Fine-Grained Constraints Following Benchmark in Long Contexts for LLMs</span>, <span class="pub-authors">Yanji He, Zhao Yang, Yuxin Jiang, Yiqian Yang, Jiaheng Wei, and Wei Wang</span>. <span class="pub-venue">EMNLP</span>, 2026.
  </li>
</ul>
</section>

<section class="llm-direction">
<h2>Learning, distillation, and data</h2>
<div class="llm-schematic">
<svg class="llm-wide" viewBox="0 0 720 244" role="img" aria-label="Three training routes: a preference update or a search over updates; distillation from a teacher to a student, or unlearning a fact; and a training set built from different texts.">
  <defs>
    <marker id="arr-t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e86c1"></path>
    </marker>
  </defs>
  <rect x="8" y="8" width="228" height="228" rx="6" fill="#ffffff" stroke="#c5d9e8" stroke-width="1.4"></rect>
  <rect x="8" y="8" width="228" height="34" rx="6" fill="#e7f2fa"></rect>
  <rect x="8" y="28" width="228" height="14" fill="#e7f2fa"></rect>
  <text x="122" y="30" text-anchor="middle" font-size="15" font-weight="600" fill="#1f5f8b">Preferences</text>
  <rect x="26" y="56" width="48" height="28" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="50" y="75" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">A</text>
  <rect x="94" y="56" width="48" height="28" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="118" y="75" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">B</text>
  <rect x="162" y="56" width="48" height="28" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="186" y="75" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">C</text>
  <line x1="50" y1="84" x2="122" y2="104" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="118" y1="84" x2="122" y2="104" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="186" y1="84" x2="122" y2="104" stroke="#2e86c1" stroke-width="1.4"></line>
  <rect x="28" y="104" width="188" height="34" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="122" y="126" text-anchor="middle" font-size="13" font-weight="600" fill="#2c3e50">preference update</text>
  <text x="122" y="162" text-anchor="middle" font-size="12" fill="#7f8c8d">or</text>
  <rect x="28" y="174" width="188" height="34" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="122" y="196" text-anchor="middle" font-size="13" font-weight="600" fill="#2c3e50">search over updates</text>

  <rect x="246" y="8" width="228" height="228" rx="6" fill="#ffffff" stroke="#c5d9e8" stroke-width="1.4"></rect>
  <rect x="246" y="8" width="228" height="34" rx="6" fill="#e7f2fa"></rect>
  <rect x="246" y="28" width="228" height="14" fill="#e7f2fa"></rect>
  <text x="360" y="30" text-anchor="middle" font-size="15" font-weight="600" fill="#1f5f8b">Distillation</text>
  <rect x="262" y="64" width="86" height="36" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="305" y="86" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">teacher</text>
  <line x1="348" y1="82" x2="378" y2="82" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-t)"></line>
  <rect x="382" y="64" width="76" height="36" rx="5" fill="#1f5f8b"></rect>
  <text x="420" y="86" text-anchor="middle" font-size="14" font-weight="600" fill="#ffffff">student</text>
  <rect x="262" y="156" width="96" height="36" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="310" y="178" text-anchor="middle" font-size="13" font-weight="600" fill="#2c3e50">entity fact</text>
  <line x1="358" y1="174" x2="384" y2="174" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-t)"></line>
  <rect x="388" y="156" width="70" height="36" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.5" stroke-dasharray="4 3"></rect>
  <text x="423" y="178" text-anchor="middle" font-size="13" font-weight="600" fill="#5d6d7e">unlearn</text>

  <rect x="484" y="8" width="228" height="228" rx="6" fill="#ffffff" stroke="#c5d9e8" stroke-width="1.4"></rect>
  <rect x="484" y="8" width="228" height="34" rx="6" fill="#e7f2fa"></rect>
  <rect x="484" y="28" width="228" height="14" fill="#e7f2fa"></rect>
  <text x="598" y="30" text-anchor="middle" font-size="15" font-weight="600" fill="#1f5f8b">Data</text>
  <rect x="504" y="56" width="40" height="50" rx="3" fill="#ffffff" stroke="#2e86c1" stroke-width="1.3"></rect>
  <line x1="512" y1="68" x2="536" y2="68" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="512" y1="76" x2="532" y2="76" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="512" y1="84" x2="536" y2="84" stroke="#8fb8d6" stroke-width="1.4"></line>
  <rect x="554" y="56" width="40" height="50" rx="3" fill="#f4f9fc" stroke="#2e86c1" stroke-width="1.3"></rect>
  <line x1="562" y1="68" x2="586" y2="68" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="562" y1="76" x2="582" y2="76" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="562" y1="84" x2="586" y2="84" stroke="#8fb8d6" stroke-width="1.4"></line>
  <rect x="604" y="56" width="40" height="50" rx="3" fill="#e5f2fa" stroke="#2e86c1" stroke-width="1.3"></rect>
  <line x1="612" y1="68" x2="636" y2="68" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="612" y1="76" x2="632" y2="76" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="612" y1="84" x2="636" y2="84" stroke="#8fb8d6" stroke-width="1.4"></line>
  <rect x="654" y="56" width="40" height="50" rx="3" fill="#d4e8f5" stroke="#2e86c1" stroke-width="1.3"></rect>
  <line x1="662" y1="68" x2="686" y2="68" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="662" y1="76" x2="682" y2="76" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="662" y1="84" x2="686" y2="84" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="524" y1="106" x2="524" y2="124" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="574" y1="106" x2="574" y2="124" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="624" y1="106" x2="624" y2="124" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="674" y1="106" x2="674" y2="124" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="524" y1="124" x2="674" y2="124" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="598" y1="124" x2="598" y2="148" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-t)"></line>
  <rect x="506" y="152" width="184" height="36" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="598" y="175" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">training set</text>
</svg>
<svg class="llm-narrow" viewBox="0 0 360 560" role="img" aria-label="Three training routes: a preference update or a search over updates; distillation from a teacher to a student, or unlearning a fact; and a training set built from different texts.">
  <defs>
    <marker id="arr-t-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e86c1"></path>
    </marker>
  </defs>
  <rect x="4" y="4" width="352" height="176" rx="6" fill="#ffffff" stroke="#c5d9e8" stroke-width="1.4"></rect>
  <rect x="4" y="4" width="352" height="32" rx="6" fill="#e7f2fa"></rect>
  <rect x="4" y="22" width="352" height="14" fill="#e7f2fa"></rect>
  <text x="180" y="25" text-anchor="middle" font-size="15" font-weight="600" fill="#1f5f8b">Preferences</text>
  <rect x="48" y="48" width="56" height="30" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="76" y="68" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">A</text>
  <rect x="152" y="48" width="56" height="30" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="180" y="68" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">B</text>
  <rect x="256" y="48" width="56" height="30" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.4"></rect>
  <text x="284" y="68" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">C</text>
  <line x1="76" y1="78" x2="180" y2="96" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="180" y1="78" x2="180" y2="96" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="284" y1="78" x2="180" y2="96" stroke="#2e86c1" stroke-width="1.4"></line>
  <rect x="40" y="96" width="280" height="32" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="180" y="117" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">preference update</text>
  <rect x="40" y="138" width="280" height="32" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="180" y="159" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">or search over updates</text>
  <rect x="4" y="190" width="352" height="168" rx="6" fill="#ffffff" stroke="#c5d9e8" stroke-width="1.4"></rect>
  <rect x="4" y="190" width="352" height="32" rx="6" fill="#e7f2fa"></rect>
  <rect x="4" y="208" width="352" height="14" fill="#e7f2fa"></rect>
  <text x="180" y="211" text-anchor="middle" font-size="15" font-weight="600" fill="#1f5f8b">Distillation</text>
  <rect x="28" y="238" width="110" height="36" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="83" y="261" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">teacher</text>
  <line x1="138" y1="256" x2="176" y2="256" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-t-n)"></line>
  <rect x="180" y="238" width="140" height="36" rx="5" fill="#1f5f8b"></rect>
  <text x="250" y="261" text-anchor="middle" font-size="14" font-weight="600" fill="#ffffff">student</text>
  <rect x="28" y="296" width="120" height="36" rx="5" fill="#f7fbfe" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="88" y="319" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">entity fact</text>
  <line x1="148" y1="314" x2="186" y2="314" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-t-n)"></line>
  <rect x="190" y="296" width="130" height="36" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.5" stroke-dasharray="4 3"></rect>
  <text x="255" y="319" text-anchor="middle" font-size="14" font-weight="600" fill="#5d6d7e">unlearn</text>
  <rect x="4" y="368" width="352" height="184" rx="6" fill="#ffffff" stroke="#c5d9e8" stroke-width="1.4"></rect>
  <rect x="4" y="368" width="352" height="32" rx="6" fill="#e7f2fa"></rect>
  <rect x="4" y="386" width="352" height="14" fill="#e7f2fa"></rect>
  <text x="180" y="389" text-anchor="middle" font-size="15" font-weight="600" fill="#1f5f8b">Data</text>
  <rect x="36" y="416" width="48" height="52" rx="3" fill="#ffffff" stroke="#2e86c1" stroke-width="1.3"></rect>
  <line x1="44" y1="430" x2="76" y2="430" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="44" y1="440" x2="72" y2="440" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="44" y1="450" x2="76" y2="450" stroke="#8fb8d6" stroke-width="1.4"></line>
  <rect x="116" y="416" width="48" height="52" rx="3" fill="#f4f9fc" stroke="#2e86c1" stroke-width="1.3"></rect>
  <line x1="124" y1="430" x2="156" y2="430" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="124" y1="440" x2="152" y2="440" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="124" y1="450" x2="156" y2="450" stroke="#8fb8d6" stroke-width="1.4"></line>
  <rect x="196" y="416" width="48" height="52" rx="3" fill="#e5f2fa" stroke="#2e86c1" stroke-width="1.3"></rect>
  <line x1="204" y1="430" x2="236" y2="430" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="204" y1="440" x2="232" y2="440" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="204" y1="450" x2="236" y2="450" stroke="#8fb8d6" stroke-width="1.4"></line>
  <rect x="276" y="416" width="48" height="52" rx="3" fill="#d4e8f5" stroke="#2e86c1" stroke-width="1.3"></rect>
  <line x1="284" y1="430" x2="316" y2="430" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="284" y1="440" x2="312" y2="440" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="284" y1="450" x2="316" y2="450" stroke="#8fb8d6" stroke-width="1.4"></line>
  <line x1="60" y1="468" x2="60" y2="486" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="140" y1="468" x2="140" y2="486" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="220" y1="468" x2="220" y2="486" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="300" y1="468" x2="300" y2="486" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="60" y1="486" x2="300" y2="486" stroke="#2e86c1" stroke-width="1.4"></line>
  <line x1="180" y1="486" x2="180" y2="506" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-t-n)"></line>
  <rect x="40" y="510" width="280" height="34" rx="5" fill="#ffffff" stroke="#2e86c1" stroke-width="1.5"></rect>
  <text x="180" y="532" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">training set</text>
</svg>
</div>
<p class="llm-claim">Training changes come from the preference signal, from distillation and unlearning, and from which text is mixed into fine-tuning.</p>
<ul class="llm-papers llm-papers-split">
  <li>
    <span class="llm-kind">Preference</span>
    <span><span class="pub-title">DGPO: Beyond Pairwise Preferences with Directional Consistent Groupwise Optimization</span>, <span class="pub-authors">Mengyi Deng, Zhiwei Li, Xin Li, Tingyu Zhu, Yulan Yuan, Zhijiang Guo, and Wei Wang</span>. <span class="pub-venue">ACL Findings</span>, 2026.</span>
  </li>
  <li>
    <span class="llm-kind">Preference</span>
    <span><span class="pub-title">Bridging and Modeling Correlations in Pairwise Data for Direct Preference Optimization</span>, <span class="pub-authors">Yuxin Jiang, Bo Huang, Yufei Wang, Xingshan Zeng, Liangyou Li, Yasheng Wang, Xin Jiang, Lifeng Shang, Ruiming Tang, and Wei Wang</span>. <span class="pub-venue">ICLR</span>, 2025.</span>
  </li>
  <li>
    <span class="llm-kind">Tune</span>
    <span><span class="pub-title">When Evolution Strategy Meets Language Models Tuning</span>, <span class="pub-authors">Bo Huang, Yuxin Jiang, Mingyang Chen, Yi Wang, Hongyang Chen, and Wei Wang</span>. <span class="pub-venue">COLING</span>, 2025.</span>
  </li>
  <li>
    <span class="llm-kind">Distill</span>
    <span><span class="pub-title">Teach a Man to Fish: Self-Adaptive Reinforced Distillation for In-Context Reasoning-based Reranker</span>, <span class="pub-authors">Wenwei Wu, Youhang Li, Mingyang Chen, Jie Yang, Xiaofeng Gu, Duyi Pan, Yiwen Wu, Kaichen Zhang, Wei Wang, and Zixuan Yuan</span>. <span class="pub-venue">EMNLP Findings</span>, 2026.</span>
  </li>
  <li>
    <span class="llm-kind">Unlearn</span>
    <span><span class="pub-title">Counterfactual Self-Distillation: A Distribution-Shaping Framework for Entity-Fact Unlearning in Large Language Models</span>, <span class="pub-authors">Ying Zhao, Yihui Zhang, Mengyi Deng, Xin Li, Yuan Tian, Wei Wang, and Yi Chang</span>. <span class="pub-venue">EMNLP Findings</span>, 2026.</span>
  </li>
  <li>
    <span class="llm-kind">Data</span>
    <span><span class="pub-title">LM-mixup: Text Data Augmentation via Language Model based Mixup</span>, <span class="pub-authors">Zhijie Deng, Zhouan Shen, Ling Li, Yao Zhou, Zhaowei Zhu, Yanji He, Wei Wang, and Jiaheng Wei</span>. <span class="pub-venue">COLM</span>, 2026.</span>
  </li>
  <li>
    <span class="llm-kind">Data</span>
    <span><span class="pub-title">Detoxifying Large Language Models via the Diversity of Toxic Samples</span>, <span class="pub-authors">Ying Zhao, Yuanzhao Guo, Xuemeng Weng, Yuan Tian, Wei Wang, and Yi Chang</span>. <span class="pub-venue">EMNLP</span>, 2025.</span>
  </li>
  <li>
    <span class="llm-kind">Data</span>
    <span><span class="pub-title">When Inverse Data Outperforms: Exploring the Pitfalls of Mixed Data in Multi-Stage Fine-Tuning</span>, <span class="pub-authors">Mengyi Deng, Xin Li, Tingyu Zhu, Zhicheng Yang, Zhijiang Guo, and Wei Wang</span>. <span class="pub-venue">EMNLP Findings</span>, 2025.</span>
  </li>
</ul>
</section>

<section class="llm-direction">
<h2>Multimodal language models</h2>
<div class="llm-schematic">
<svg class="llm-wide" viewBox="0 0 720 268" role="img" aria-label="Text, vision, and another modality go into a general large model, which adds semantics used for the same task in a source domain and a new domain.">
  <defs>
    <marker id="arr-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e86c1"></path>
    </marker>
  </defs>
  <rect x="36" y="8" width="150" height="38" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="111" y="32" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Text</text>
  <rect x="285" y="8" width="150" height="38" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="360" y="32" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Vision</text>
  <rect x="534" y="8" width="150" height="38" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="609" y="32" text-anchor="middle" font-size="15" font-weight="600" fill="#2c3e50">Other</text>
  <line x1="111" y1="46" x2="300" y2="78" stroke="#2e86c1" stroke-width="1.5"></line>
  <line x1="360" y1="46" x2="360" y2="78" stroke="#2e86c1" stroke-width="1.5"></line>
  <line x1="609" y1="46" x2="420" y2="78" stroke="#2e86c1" stroke-width="1.5"></line>
  <rect x="190" y="78" width="340" height="44" rx="6" fill="#1f5f8b"></rect>
  <text x="360" y="105" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">General large model</text>
  <line x1="360" y1="122" x2="360" y2="146" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-m)"></line>
  <rect x="230" y="150" width="260" height="36" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="360" y="173" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Added semantics</text>
  <line x1="300" y1="186" x2="160" y2="214" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-m)"></line>
  <line x1="420" y1="186" x2="560" y2="214" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-m)"></line>
  <text x="360" y="208" text-anchor="middle" font-size="12" fill="#7f8c8d">same task</text>
  <rect x="40" y="218" width="220" height="38" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="150" y="242" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Source domain</text>
  <rect x="460" y="218" width="220" height="38" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="570" y="242" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">New domain</text>
</svg>
<svg class="llm-narrow" viewBox="0 0 360 268" role="img" aria-label="Text, vision, and another modality go into a general large model, which adds semantics used for the same task in a source domain and a new domain.">
  <defs>
    <marker id="arr-m-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#2e86c1"></path>
    </marker>
  </defs>
  <rect x="8" y="6" width="104" height="34" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="60" y="28" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Text</text>
  <rect x="128" y="6" width="104" height="34" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="180" y="28" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Vision</text>
  <rect x="248" y="6" width="104" height="34" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="300" y="28" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Other</text>
  <line x1="60" y1="40" x2="140" y2="68" stroke="#2e86c1" stroke-width="1.5"></line>
  <line x1="180" y1="40" x2="180" y2="68" stroke="#2e86c1" stroke-width="1.5"></line>
  <line x1="300" y1="40" x2="220" y2="68" stroke="#2e86c1" stroke-width="1.5"></line>
  <rect x="30" y="68" width="300" height="40" rx="6" fill="#1f5f8b"></rect>
  <text x="180" y="93" text-anchor="middle" font-size="15" font-weight="600" fill="#ffffff">General large model</text>
  <line x1="180" y1="108" x2="180" y2="128" stroke="#2e86c1" stroke-width="1.6" marker-end="url(#arr-m-n)"></line>
  <rect x="50" y="132" width="260" height="34" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="180" y="154" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Added semantics</text>
  <line x1="120" y1="166" x2="80" y2="196" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-m-n)"></line>
  <line x1="240" y1="166" x2="280" y2="196" stroke="#2e86c1" stroke-width="1.5" marker-end="url(#arr-m-n)"></line>
  <text x="180" y="190" text-anchor="middle" font-size="12" fill="#7f8c8d">same task</text>
  <rect x="8" y="204" width="160" height="36" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="88" y="227" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">Source domain</text>
  <rect x="192" y="204" width="160" height="36" rx="6" fill="#ffffff" stroke="#2e86c1" stroke-width="1.6"></rect>
  <text x="272" y="227" text-anchor="middle" font-size="14" font-weight="600" fill="#2c3e50">New domain</text>
</svg>
</div>
<p class="llm-claim">A general large model adds semantic features across modalities so the same task still runs when the domain changes.</p>
<ul class="llm-papers">
  <li>
    <span class="pub-title">通用大模型驱动的多模态语义增强域泛化方法</span>, <span class="pub-authors">张欣傲雪, 张晓博, 包金雨, 赵紫煊, 王炜, and 杨燕</span>. <span class="pub-venue">Science China Information Sciences</span>, 2026.
  </li>
</ul>
</section>

///
