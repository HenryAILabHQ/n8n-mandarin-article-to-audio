# Mandarin voice studio · 普通话配音工作台

**[Free script preview · 免费校稿与试听](https://henryailabhq.github.io/n8n-mandarin-article-to-audio/)** · **[Download n8n v2.1 JSON · 下载分章预览版](https://github.com/HenryAILabHQ/n8n-mandarin-article-to-audio/releases/download/chapters-v2.1/Henry-Mandarin-Chapters-v2.1-n8n3.json)** · [64s tutorial · 视频教程](https://youtu.be/AtwPKuPiK9E)

Try a [tech explainer](https://henryailabhq.github.io/n8n-mandarin-article-to-audio/#tech), [course](https://henryailabhq.github.io/n8n-mandarin-article-to-audio/#courses), [article](https://henryailabhq.github.io/n8n-mandarin-article-to-audio/#articles) or [commercial](https://henryailabhq.github.io/n8n-mandarin-article-to-audio/#ads). Check dates, percentages and abbreviations, then copy the reading script or save a TXT file. The browser processes your text locally. The player uses a fixed sample from the tutorial.

## Chapters v2.1 · n8n pre-release

1. Import the v2.1 JSON into n8n. In **Configure input**, paste Chinese text into `article`, separate chapters with blank lines, clear `rssUrl` and run `preview`. No key is needed for this step.
2. Check chapter numbers in **Review chapters**. Copy the full `approvedText` to its matching input. Connect an ElevenLabs Header Auth credential named `xi-api-key` with Text to Speech permission in **Synthesize with Henry V4**.
3. Set `onlyChapter` to 1 and `mode` to `speak` to try one chapter. Open **Download ZIP** for the MP3, script and manifest. After edits, preview again and update the approved text. Select a chapter number to replace just that section. Zero regenerates every chapter.

Each recording uses ElevenLabs credits. Henry AI Lab may earn royalties when you use [Henry](https://elevenlabs.io/voices/G7hYRdg2L7YRMnIuBwxY). Review names and units before recording. [Limits and release notes](https://github.com/HenryAILabHQ/n8n-mandarin-article-to-audio/releases/tag/chapters-v2.1)

**中文快速上手**　打开[免费工作台](https://henryailabhq.github.io/n8n-mandarin-article-to-audio/)，粘贴中文原稿，用空行分章。下载上方 v2.1 JSON 导入 n8n。先用 preview 核对章节，再将完整 approvedText 粘回同名字段，设置 onlyChapter 为 1，连接 ElevenLabs 凭据，切换到 speak 试录首章。每批最多 12 章，默认每次选中不超过 3,000 字符。文字预览免费，配音消耗 ElevenLabs 积分。使用 Henry 音色时创作者可能获得分成。

## ElevenLabs templates · 配音模板

[Education & technology · 科技解说](https://elevenlabs.io/app/templates/It0ozLDE62FfogpIf5iT) · [Henry Lip Sync · 双语口型同步](https://elevenlabs.io/app/templates/yaL8BrCLQPa2yKaCqjjn) · [Henry Ad Studio · 广告](https://elevenlabs.io/app/templates/3EKcZd1ZfpimvoEZhIGP)

---

## Legacy workflow v1.0.0 · 旧版工作流

The remaining instructions cover the v1 file in the repository root. For chapters, use the v2.1 download above. 下方翻译、定时任务和 Google Drive 说明仅针对旧版。

**[Download the n8n workflow · v1.0.0](https://github.com/HenryAILabHQ/n8n-mandarin-article-to-audio/releases/download/v1.0.0/Henry-Article-to-Audio.json)** · [Hear Henry in Mandarin](https://elevenlabs.io/voices/G7hYRdg2L7YRMnIuBwxY) · [Python & Node.js starter kit](https://github.com/HenryAILabHQ/henry-mandarin-voice-starter-kit)

**Try a pronunciation check.** Paste `今天用电减少了12.5%。` into `article`, leave `rssUrl` empty and run `preview`. Look for `今天用电减少了百分之十二点五。` in the script. No API key is needed for this step. Switch to `speak` only when you are ready to use ElevenLabs credits.

**中文上手**　下载上方 JSON，在 n8n 里选择 **Import from File**。先用 `preview` 检查数字读法，确认后再切换到 `speak` 配音。打开 **Download MP3 → View** 即可试听。

Turn a short Chinese lesson into an MP3, or make a Mandarin audio brief from an English article. The workflow selects one item, prepares a script, checks the audio response and optionally saves it to Google Drive. It uses [Henry](https://elevenlabs.io/voices/G7hYRdg2L7YRMnIuBwxY) with Eleven v4. You can replace the voice ID in the speech URL with another accessible Mandarin voice.

**[Open the n8n workflow JSON](Henry-Article-to-Audio.json)** · [ElevenLabs speech API](https://elevenlabs.io/docs/api-reference/text-to-speech/convert) · [n8n import help](https://docs.n8n.io/workflows/export-import/)

### Try the included sample

1. Download the raw JSON file. In a blank n8n workflow, use **Import from File**. Leave the clock disabled.
2. Execute the sample. Open **Read script preview** to see the prepared script and character count. This default path uses no API keys or paid services.
3. In **Configure input**, paste plain text into **article** and edit **title**. For a feed, enter a trusted public HTTPS URL in **rssUrl**. The feed takes precedence. Do not paste tokens or private URLs.

| Mode | What happens | Credentials used |
|---|---|---|
| preview | Clean the supplied text and show pronunciation edits | None |
| translate | Make a short Mandarin brief and stop for review | OpenAI |
| speak | Synthesize the prepared Mandarin script once | ElevenLabs |
| translate+speak | Make a new brief and synthesize it in the same run | OpenAI and ElevenLabs |

Translation uses GPT-5 mini. It condenses long articles and may omit details or misstate facts. To narrate an approved translation exactly as reviewed, paste it into **article**, clear **rssUrl**, select **speak** and check the pronunciation edits. Repeating translate+speak makes another model request.

### Connect only what you need

- For speech, add Henry to your ElevenLabs workspace if needed and confirm your key can call Eleven v4. In **Synthesize with Henry V4**, select a Header Auth credential. Its header name is **xi-api-key** and its value is your own key. Do not put the value in the workflow. Henry AI Lab provides this voice and may earn usage-based rewards.
- For translation, select an OpenAI API credential in **Draft a Mandarin brief**. API billing is separate. Use material you have permission to process. The workflow sends the article to OpenAI only in translation modes and sends the prepared script to ElevenLabs only in speech modes.
- For download, open the **Download MP3** binary output during the execution. For storage, select a Google Drive credential and a private folder in **Upload private MP3**, then set **saveToDrive** to true. The default destination is My Drive root. Review access and n8n execution retention before using private content.

### Daily brief

Start with a manual RSS preview. The workflow uses the newest dated entry or the first entry if none has a date. It reads the feed body, which may only be an excerpt. It does not visit links, process attachments or backfill skipped entries.

Set **rssUrl**, select **speak** or **translate+speak**, enable **saveToDrive**, test the upload and check your spending limits. Leave **scheduled** as an expression. Enable **Daily at 08:00**, choose a timezone and publish the workflow. The default is 08:00 Asia/Shanghai. Disable the clock or unpublish to pause.

After a successful scheduled upload, the workflow remembers up to 50 recent item keys in [n8n workflow static data](https://docs.n8n.io/code/cookbook/builtin/get-workflow-static-data/). Manual runs bypass this check. A first scheduled run can process the manually tested article again. Overlapping runs, changed feed IDs or lost state can also cause repeats. Use a single schedule. No node retries automatically. If Drive fails, pause the schedule and recover the binary from **Check and name MP3** before rerunning. An earlier API call may already be billed.

### Limits and checks

The workflow accepts up to 12,000 input characters and stops before speech above 1,200 script characters. It expands common dates, percentages and abbreviations. Check names, figures and technical terms before sharing. A character count is not a price quote. Use trusted feeds, review automated summaries and avoid sensitive material.

Run **node test.mjs** with Node.js 22 or later for 16 offline checks. The sample was imported and run on n8n 2.50.20. The translation and speech path was exercised with simulated HTTP responses. No live paid generation, Drive upload or scheduled production run was part of those checks.

### 中文快速使用

在 n8n 新建工作流，导入本目录的 JSON，直接运行。打开 **Read script preview** 查看中文示例和字数。默认不调用付费接口。

在 **Configure input** 中将中文正文粘贴到 **article**，清空 **rssUrl**。选 **speak** 直接配音。英文材料可先选 **translate**，核对译稿后粘回正文，再选 **speak**。选 **translate+speak** 会重新生成摘要后立即配音。密钥只填在 n8n 凭据中。

定时模式需配置 RSS、配音和 Google Drive。先手动测试，确认额度后再启用时钟并发布。每次只处理最新一篇。上传失败时先暂停定时任务，以免重复计费。
