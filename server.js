<article class="card" style="--accent:#a88bff;--glow:#9a7cff">
<div class="metric-head"><span>تحميلات الملفات</span><span class="ico">⇩</span></div>
<div class="number">8,570</div>
<div class="hint">إجمالي التحميلات المُدخل</div>
</article>

<article class="card" style="--accent:#72e6a6;--glow:#72e6a6">
<div class="metric-head"><span>عدد المشاهدات</span><span class="ico">◉</span></div>
<div class="number">34,680</div>
<div class="hint">إجمالي المشاهدات المُدخل</div>
</article>

</section>

<nav class="actions" aria-label="روابط القناة">
<a class="btn primary" href="https://t.me/Zdcsj2" target="_blank" rel="noopener">✈ انضم في قناتنا على التليجرام</a>
<a class="btn secondary" href="https://www.tiktok.com/@zdcsj2?_r=1&amp;_t=ZS-9CVJPTjsL5t" target="_blank" rel="noopener">♪ حساب تيك توك</a>
</nav>

<footer class="footer">
<span>© <span id="year"></span> ZDCSJ2 — جميع الحقوق محفوظة</span>
<span>المطوّر: <a class="dev" href="https://t.me/n_mh332" target="_blank" rel="noopener">@n_mh332</a></span>
</footer>

<p class="note">عدد المشتركين يتم جلبه مباشرة من Telegram، أما بقية الأرقام فهي أرقام مُدخلة يدوياً.</p>

</main>

<script>
document.getElementById('year').textContent = new Date().getFullYear();

async function updateMembers(){
    const el = document.getElementById('membersCount');
    try{
        const response = await fetch('/api/members');
        if(!response.ok) throw new Error('API error');
        const data = await response.json();
        if(typeof data.count !== 'number') throw new Error('Invalid count');
        el.textContent = data.count.toLocaleString('en-US');
    }catch(error){
        el.textContent = 'غير متاح';
    }
}

updateMembers();
setInterval(updateMembers, 60000);
</script>
</body>
</html>
