/* KUZGUN TEMA v5.0 - Flarum 2.0.2 - yalnizca forum arayuzu, yonetim paneline dokunmaz */
(function () {
  'use strict';
  if (window.KUZGUN_V5) return;
  var KZ = (window.KUZGUN_V5 = { version: '5.0.0', registered: false, booted: false });

  function warn(where, e) {
    if (window.console && console.warn) console.warn('[KUZGUN] ' + where, e);
  }
  function safe(where, fn, ctx, args) {
    try {
      return fn.apply(ctx, args || []);
    } catch (e) {
      warn(where, e);
    }
  }
  function canRegister() {
    return !!(window.app && window.flarum && flarum.reg && typeof flarum.reg.get === 'function' && app.initializers && typeof app.initializers.add === 'function');
  }
  function run() {
    if (KZ.booted) return;
    KZ.booted = true;
    safe('init', init);
  }
  function register() {
    if (KZ.registered) return true;
    if (!canRegister()) return false;
    KZ.registered = true;
    if (app.forum) {
      run();
      safe('redraw', function () { m.redraw(); });
    } else {
      app.initializers.add('kuzgun-theme', run, -100);
    }
    return true;
  }
  if (!register()) {
    var bootWatch = new MutationObserver(function () {
      if (register()) bootWatch.disconnect();
    });
    bootWatch.observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', function () {
      if (register()) bootWatch.disconnect();
    });
    window.addEventListener('load', function () {
      bootWatch.disconnect();
      register();
    });
  }

  /* ---------- ortak yardimcilar ---------- */
  var E, O, C = {};

  function R(id, ns) {
    try {
      return flarum.reg.get(ns || 'core', id);
    } catch (e) {
      return undefined;
    }
  }
  function hasRoute(name) {
    return !!(app.routes && app.routes[name]);
  }
  function route(name, params) {
    if (!hasRoute(name)) return null;
    try {
      return app.route(name, params || {});
    } catch (e) {
      return null;
    }
  }
  function homeHref() {
    var names = Object.keys(app.routes || {});
    for (var i = 0; i < names.length; i++) if (app.routes[names[i]].path === '/') return route(names[i]);
    return route('index');
  }
  function num(v) {
    return typeof v === 'number' && isFinite(v) ? v : null;
  }
  function fmt(n) {
    try {
      return n.toLocaleString('tr-TR');
    } catch (e) {
      return String(n);
    }
  }
  function isPhone() {
    try {
      return app.screen() === 'phone';
    } catch (e) {
      return window.innerWidth < 768;
    }
  }
  function userGroups(user) {
    var groups = (user && user.groups && user.groups()) || [];
    return groups.filter(function (g) {
      return g && g.id && g.id() !== '2' && g.id() !== '3';
    });
  }
  function memberGroupName() {
    var g = app.store.getById('groups', '3');
    return g ? g.nameSingular() : null;
  }
  function userRanks(user) {
    try {
      var r = user && user.ranks && user.ranks();
      return Array.isArray(r) ? r.filter(Boolean) : [];
    } catch (e) {
      return [];
    }
  }
  function primaryTag(d) {
    var tags = (d.tags && d.tags()) || [];
    tags = tags.filter(Boolean);
    var child = tags.filter(function (t) { return t.parent && t.parent(); })[0];
    var prim = tags.filter(function (t) { return t.position && t.position() !== null; })[0];
    return child || prim || tags[0] || null;
  }
  function parentTag(tag) {
    var p = tag && tag.parent && tag.parent();
    return p || null;
  }

  /* ---------- baslatma ---------- */
  function init() {
    var ext = R('common/extend');
    if (!ext || !ext.extend) return warn('init', 'extend bulunamadi');
    E = ext.extend;
    O = ext.override;
    C.Component = R('common/Component');
    C.LinkButton = R('common/components/LinkButton');
    C.Button = R('common/components/Button');
    C.Link = R('common/components/Link');
    C.Avatar = R('common/components/Avatar');
    C.Icon = R('common/components/Icon');
    C.Separator = R('common/components/Separator');
    C.Dropdown = R('common/components/Dropdown');
    C.Modal = R('common/components/FormModal') || R('common/components/Modal');
    C.Tooltip = R('common/components/Tooltip');
    C.LoadingIndicator = R('common/components/LoadingIndicator');
    C.ItemList = R('common/utils/ItemList');
    C.listItems = R('common/helpers/listItems');
    C.humanTime = R('common/helpers/humanTime');
    C.username = R('common/helpers/username');
    C.UserCard = R('forum/components/UserCard');
    C.DiscussionControls = R('forum/utils/DiscussionControls');

    document.documentElement.classList.add('kz-v5');

    [featNav, featSession, featActivity, featDiscussionList, featHero, featPosts, featMemberCard, featProfile, featEditor, featSettings].forEach(function (f) {
      safe(f.name || 'feature', f);
    });
  }

  function icon(name) {
    return C.Icon ? m(C.Icon, { name: name }) : m('i', { className: 'icon ' + name, 'aria-hidden': 'true' });
  }

  /* ---------- 1) ust gezinme ---------- */
  function featNav() {
    var HP = R('forum/components/HeaderPrimary');
    if (!HP || !C.LinkButton) return;
    E(HP.prototype, 'items', function (items) {
      safe('nav', function () {
        function add(key, ic, label, href, prio) {
          if (!href || items.has(key)) return;
          items.add(key, m(C.LinkButton, { href: href, icon: ic, className: 'Button Button--link kz-navLink' }, label), prio);
        }
        add('kzHome', 'fas fa-home', 'Ana Sayfa', homeHref(), 100);
        add('kzCategories', 'fas fa-th-list', 'Kategoriler', route('tags'), 90);
        add('kzNewPosts', 'far fa-comments', 'Yeni Mesajlar', route('index', { sort: 'latest' }), 80);
        add('kzNewTopics', 'far fa-file-alt', 'Yeni Konular', route('index', { sort: 'newest' }), 70);
        if (app.forum.attribute('canViewUserDirectory')) add('kzMembers', 'fas fa-users', 'Üyeler', route('fof_user_directory'), 60);
        if (app.forum.attribute('canUseChat')) add('kzChat', 'fas fa-comment-dots', 'Sohbet', route('chat.index'), 50);
      });
    });
  }

  /* ---------- 2) hesap menusu ---------- */
  function featSession() {
    var SD = R('forum/components/SessionDropdown');
    if (!SD || !C.LinkButton) return;
    E(SD.prototype, 'items', function (items) {
      safe('session', function () {
        var u = app.session.user;
        if (!u) return;
        /* app.route() kendisine verilen nesneyi tuketir: her cagriya taze nesne */
        var p = function () { return { username: u.slug() }; };
        function link(key, ic, label, href, prio, extra) {
          if (!href) return;
          var attrs = { href: href, icon: ic };
          if (extra) for (var k in extra) attrs[k] = extra[k];
          var vnode = m(C.LinkButton, attrs, label);
          if (items.has(key)) {
            items.setContent(key, vnode);
            items.setPriority(key, prio);
          } else items.add(key, vnode, prio);
        }
        link('profile', 'fas fa-user', 'Profilim', app.route.user(u), 100);
        link('settings', 'fas fa-cog', 'Hesap ayarlarım', route('settings'), 90);
        if (u.attribute('canEditSignature') || u.attribute('canHaveSignature')) link('kzSignature', 'fas fa-signature', 'İmza', route('user.signature', p()), 80);
        link('kzFollowedUsers', 'fas fa-user-friends', 'Takip edilen kullanıcılar', route('user.followedUsers', p()), 70);
        link('kzFollowedTags', 'fas fa-tags', 'Takip edilen kategoriler', route('following'), 60);
        link('kzNotifPrefs', 'fas fa-bell', 'Bildirim tercihleri', route('settings'), 50, {
          onclick: function () {
            KZ.scrollToNotif = true;
          },
        });
        link('kzSecurity', 'fas fa-shield-alt', 'Güvenlik', route('user.security', p()), 40);
      });
    });
  }

  function featSettings() {
    E('flarum/forum/components/SettingsPage', 'oncreate', function () {
      if (!KZ.scrollToNotif) return;
      KZ.scrollToNotif = false;
      var tries = 0;
      (function go() {
        var el = document.querySelector('.NotificationGrid, .Settings-notifications');
        if (el) {
          var top = el.getBoundingClientRect().top + window.pageYOffset - 70;
          window.scrollTo(0, top);
        } else if (++tries < 20) setTimeout(go, 100);
      })();
    });
  }

  /* ---------- 3) Son Aktiviteler ---------- */
  var ACT_TTL = 60000;
  var actCache = {};
  var actInflight = {};
  var ACT_TABS = [
    { key: 'posts', label: 'Yeni Mesajlar', icon: 'far fa-comments', sort: '-lastPostedAt', limit: 10, by: 'lastPostedAt' },
    { key: 'topics', label: 'Yeni Konular', icon: 'far fa-file-alt', sort: '-createdAt', limit: 10, by: 'createdAt' },
    { key: 'popular', label: 'Popüler', icon: 'fas fa-fire', sort: '-commentCount', limit: 10 },
    {
      key: 'unanswered', label: 'Yanıtsız', icon: 'far fa-question-circle', sort: 'commentCount,-createdAt', limit: 20, by: 'createdAt',
      filter: function (d) { return (d.commentCount() || 0) <= 1; },
    },
  ];
  KZ.activityTab = 'posts';

  function actKey(tab) {
    return (app.session.user ? app.session.user.id() : 'guest') + ':' + tab.key;
  }
  function loadActivity(tab, force) {
    var key = actKey(tab);
    var c = actCache[key];
    if (!force && c && !c.error && Date.now() - c.at < ACT_TTL) return Promise.resolve(c);
    if (actInflight[key]) return actInflight[key];
    var params = { sort: tab.sort, page: { limit: tab.limit }, include: 'user,lastPostedUser,tags' };
    actInflight[key] = app.store
      .find('discussions', params, undefined, { errorHandler: function () {} })
      .then(function (list) {
        var arr = Array.prototype.slice.call(list || []).filter(Boolean);
        if (tab.filter) arr = arr.filter(tab.filter);
        if (tab.by) {
          arr.sort(function (a, b) {
            var x = a[tab.by]() || 0, y = b[tab.by]() || 0;
            return y - x;
          });
        }
        actCache[key] = { at: Date.now(), ids: arr.slice(0, 10).map(function (d) { return d.id(); }), error: null };
        return actCache[key];
      })
      .catch(function (e) {
        actCache[key] = { at: Date.now(), ids: [], error: (e && e.status) || 'network' };
        return actCache[key];
      })
      .then(function (res) {
        delete actInflight[key];
        m.redraw();
        return res;
      });
    return actInflight[key];
  }

  function makeActivityComponent() {
    if (!C.Component) return null;
    var Comp = C.Component;
    class KzActivity extends Comp {
      oninit(vnode) {
        super.oninit(vnode);
        this.tab = ACT_TABS.filter(function (t) { return t.key === KZ.activityTab; })[0] || ACT_TABS[0];
        loadActivity(this.tab, false);
      }
      select(tab) {
        this.tab = tab;
        KZ.activityTab = tab.key;
        loadActivity(tab, false);
      }
      view() {
        var self = this;
        var tab = this.tab;
        var key = actKey(tab);
        var state = actCache[key];
        var loading = !!actInflight[key];
        var body;
        if (!state && loading) body = m('div.kz-act-state', C.LoadingIndicator ? m(C.LoadingIndicator, { size: 'small', display: 'inline' }) : 'Yükleniyor…');
        else if (state && state.error) {
          body = m('div.kz-act-state.kz-act-error', [
            icon('fas fa-exclamation-triangle'),
            m('span', state.error === 'network' ? ' Bağlantı kurulamadı.' : ' Etkinlikler yüklenemedi (' + state.error + ').'),
            m('button.Button.Button--link.kz-act-retry', { type: 'button', onclick: function () { loadActivity(tab, true); } }, 'Tekrar dene'),
          ]);
        } else if (state) {
          var rows = state.ids
            .map(function (id) { return app.store.getById('discussions', id); })
            .filter(function (d) { return d && !(d.isHidden && d.isHidden()); });
          body = rows.length
            ? m('ol.kz-act-list', rows.map(function (d) { return self.row(d, tab); }))
            : m('div.kz-act-state', tab.key === 'unanswered' ? 'Yanıt bekleyen konu yok.' : 'Henüz gösterilecek etkinlik yok.');
        } else body = m('div.kz-act-state', '');

        return m('section.kz-activity', { 'aria-label': 'Son Aktiviteler' }, [
          m('header.kz-act-head', [
            m('h2.kz-act-title', [icon('fas fa-bolt'), ' Son Aktiviteler']),
            m('button.Button.Button--icon.Button--link.kz-act-refresh', {
              type: 'button', 'aria-label': 'Yenile', title: 'Yenile', disabled: loading,
              onclick: function () { loadActivity(tab, true); },
            }, icon(loading ? 'fas fa-circle-notch fa-spin' : 'fas fa-sync-alt')),
          ]),
          m('div.kz-act-tabs', { role: 'tablist' }, ACT_TABS.map(function (t) {
            var on = t.key === tab.key;
            return m('button.kz-act-tab', {
              type: 'button', role: 'tab', 'aria-selected': on ? 'true' : 'false', className: on ? 'is-active' : '',
              onclick: function () { self.select(t); },
            }, [icon(t.icon), m('span', t.label)]);
          })),
          m('div.kz-act-body', { role: 'tabpanel', 'aria-busy': loading ? 'true' : 'false' }, body),
        ]);
      }
      row(d, tab) {
        var isPosts = tab.key === 'posts';
        var user = isPosts ? d.lastPostedUser() : d.user();
        var time = isPosts ? d.lastPostedAt() : d.createdAt();
        var href = isPosts && d.lastPostNumber() ? app.route.discussion(d, d.lastPostNumber()) : app.route.discussion(d);
        var tag = primaryTag(d);
        var replies = Math.max(0, (d.commentCount() || 1) - 1);
        var unread = d.isUnread && d.isUnread();
        return m('li.kz-act-row', { key: d.id(), className: unread ? 'is-unread' : '' }, [
          user
            ? m(C.Link, { href: app.route.user(user), className: 'kz-act-av', 'data-kz-card': user.slug(), 'aria-label': user.displayName() }, m(C.Avatar, { user: user }))
            : m('span.kz-act-av', m(C.Avatar, { user: null })),
          m('div.kz-act-main', [
            m(C.Link, { href: href, className: 'kz-act-topic' }, [d.isSticky && d.isSticky() ? m('span.kz-flag', { title: 'Sabit' }, icon('fas fa-thumbtack')) : null, d.title()]),
            m('div.kz-act-meta', [
              tag ? m(C.Link, { href: route('tag', { tags: tag.slug() }), className: 'kz-act-cat' }, tag.name()) : null,
              m('span.kz-act-user', C.username(user)),
              m('span.kz-act-time', C.humanTime(time)),
            ]),
          ]),
          m('div.kz-act-count', { title: isPosts || tab.key !== 'popular' ? 'Yanıt sayısı' : 'Yanıt sayısı (en çok)' }, [m('b', fmt(replies)), m('span', 'yanıt')]),
        ]);
      }
    }
    return KzActivity;
  }

  function featActivity() {
    var Activity = makeActivityComponent();
    if (!Activity) return;
    E('ext:fof/categories/forum/components/CategoriesPage', 'contentItems', function (items) {
      if (!items.has('kzActivity')) items.add('kzActivity', m(Activity), 200);
    });
  }

  /* ---------- 4) konu listesi ---------- */
  function featDiscussionList() {
    var DLI = R('forum/components/DiscussionListItem');
    if (!DLI) return;
    E(DLI.prototype, 'infoItems', function (items) {
      var d = this.attrs.discussion;
      if (!d || (this.attrs.params && this.attrs.params.q)) return;
      if (this.showFirstPost && this.showFirstPost()) return;
      var u = d.user();
      items.add('kzStarter', m('span.kz-dl-starter', [icon('far fa-user'), ' ', C.username(u), ' · ', C.humanTime(d.createdAt())]), 10);
    });
    E(DLI.prototype, 'statsItems', function (items) {
      var d = this.attrs.discussion;
      if (!d) return;
      var u = d.lastPostedUser();
      var t = d.lastPostedAt();
      if (!t) return;
      items.add('kzLast', m('div.kz-dl-last', [
        u ? m(C.Link, { href: app.route.user(u), className: 'kz-dl-lastAv', 'data-kz-card': u.slug(), tabindex: -1 }, m(C.Avatar, { user: u })) : m('span.kz-dl-lastAv', m(C.Avatar, { user: null })),
        m('div.kz-dl-lastText', [
          m(C.Link, { href: app.route.discussion(d, d.lastPostNumber() || 1), className: 'kz-dl-lastTime' }, C.humanTime(t)),
          m('span.kz-dl-lastUser', C.username(u)),
        ]),
      ]), 60);
    });
  }

  /* ---------- 5) konu basligi: breadcrumb + baslatan ---------- */
  function featHero() {
    var DH = R('forum/components/DiscussionHero');
    if (!DH) return;
    E(DH.prototype, 'items', function (items) {
      var d = this.attrs.discussion;
      if (!d) return;
      var crumbs = [m(C.Link, { href: homeHref() }, [icon('fas fa-home'), m('span.kz-sr', 'Ana Sayfa')])];
      var tag = primaryTag(d);
      var parent = parentTag(tag);
      if (parent) crumbs.push(m(C.Link, { href: route('tag', { tags: parent.slug() }) }, parent.name()));
      if (tag) crumbs.push(m(C.Link, { href: route('tag', { tags: tag.slug() }) }, tag.name()));
      var list = [];
      crumbs.forEach(function (c, i) {
        if (i) list.push(m('span.kz-crumb-sep', { 'aria-hidden': 'true' }, '›'));
        list.push(c);
      });
      items.add('kzCrumbs', m('nav.kz-crumbs', { 'aria-label': 'Konum' }, list), 20);
      if (tag && items.has('tags')) items.remove('tags');
      var u = d.user();
      var replies = Math.max(0, (d.commentCount() || 1) - 1);
      items.add('kzByline', m('div.kz-byline', [
        u ? m(C.Link, { href: app.route.user(u), className: 'kz-byline-av', 'data-kz-card': u.slug() }, m(C.Avatar, { user: u })) : null,
        m('span', ['Başlatan ', m('strong', C.username(u))]),
        m('span.kz-dot', '·'),
        C.humanTime(d.createdAt()),
        m('span.kz-dot', '·'),
        m('span', fmt(replies) + ' yanıt'),
      ]), -10);
    });
  }

  /* ---------- 6) gonderiler: XF kullanici paneli ---------- */
  function groupBadges(user) {
    var groups = userGroups(user);
    if (!groups.length) {
      var mg = user ? memberGroupName() : null;
      return mg ? [m('span.kz-ut', mg)] : [];
    }
    return groups.map(function (g) {
      var color = g.color && g.color();
      return m('span.kz-ut.kz-ut--group', { style: color ? { '--kz-group': color } : null }, [g.icon && g.icon() ? icon(g.icon()) : null, ' ', g.nameSingular()]);
    });
  }
  function rankBadges(user) {
    return userRanks(user).map(function (r) {
      var color = r.color && r.color();
      return m('span.kz-rank', { style: color ? { '--kz-rank': color } : null }, r.name && r.name());
    });
  }
  function userStats(user) {
    if (!user) return [];
    var out = [];
    var joined = user.joinTime && user.joinTime();
    if (joined) out.push(['Katılım', joined.toLocaleDateString('tr-TR', { month: 'short', year: 'numeric' })]);
    var cc = num(user.commentCount && user.commentCount());
    if (cc !== null) out.push(['Mesaj', fmt(cc)]);
    if (app.forum.attribute('gamificationExtensionEnabled')) {
      var pts = num(user.attribute('points'));
      if (pts !== null) out.push(['Puan', fmt(pts)]);
    }
    return out;
  }
  function shareLink(url, title) {
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function () {});
      return;
    }
    var done = function () { app.alerts.show({ type: 'success' }, 'Bağlantı kopyalandı.'); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, function () { window.prompt('Bağlantı:', url); });
    else window.prompt('Bağlantı:', url);
  }

  function featPosts() {
    var CP = R('forum/components/CommentPost');
    if (!CP) return;
    E(CP.prototype, 'sideItems', function (items) {
      var post = this.attrs.post;
      var user = post && post.user();
      if (!user) return;
      var stats = userStats(user);
      items.add('kzUser', m('div.kz-pu', [
        m(C.Link, { href: app.route.user(user), className: 'kz-pu-name', 'data-kz-card': user.slug() }, C.username(user)),
        m('div.kz-pu-titles', groupBadges(user).concat(rankBadges(user))),
        stats.length ? m('dl.kz-pu-stats', stats.map(function (s) { return [m('dt', s[0]), m('dd', s[1])]; })) : null,
      ]), 50);
    });
    E(CP.prototype, 'headerItems', function (items) {
      var post = this.attrs.post;
      if (!post) return;
      var user = post.user();
      if (user) items.add('kzUserMeta', m('div.kz-pu-inline', groupBadges(user).concat(rankBadges(user))), 90);
      var d = post.discussion();
      var url = app.forum.attribute('baseUrl') + app.route.post(post);
      items.add('kzPostNumber', m('div.kz-postref', [
        m('button.Button.Button--icon.Button--link.kz-share', {
          type: 'button', 'aria-label': 'Paylaş', title: 'Paylaş',
          onclick: function (e) { e.preventDefault(); shareLink(url, d ? d.title() : document.title); },
        }, icon('fas fa-share-alt')),
        m('a.kz-postnum', { href: app.route.post(post), title: 'Gönderi bağlantısı', onclick: function (e) {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
          e.preventDefault();
          m.route.set(app.route.post(post));
        } }, '#' + post.number()),
      ]), -100);
    });
    E(CP.prototype, 'actionItems', function (items) {
      var post = this.attrs.post;
      var d = post && post.discussion();
      if (!d || !C.DiscussionControls || items.has('reply') || items.has('kzReply')) return;
      if (post.isHidden && post.isHidden()) return;
      if (app.session.user && !(d.canReply && d.canReply())) return;
      items.add('kzReply', m(C.Button, {
        className: 'Button Button--link kz-replyBtn', icon: 'fas fa-reply',
        onclick: function () { C.DiscussionControls.replyAction.call(d, true, false).catch(function () {}); },
      }, 'Yanıtla'), -50);
    });
  }

  /* ---------- 7) uye karti (tek kart) ---------- */
  var card = { host: null, user: null, anchor: null, open: false, hoverT: 0, leaveT: 0, scrollY: 0, fetched: {} };

  function featMemberCard() {
    var CP = R('forum/components/CommentPost');
    if (!C.UserCard) return;
    if (CP && O) {
      O(CP.prototype, 'listenForCard', function () {});
    }
    E(C.UserCard.prototype, 'contentItems', function (items) {
      var user = this.attrs.user;
      if (!user || items.has('kzStats')) return;
      var s = [];
      var cc = num(user.commentCount && user.commentCount());
      if (cc !== null) s.push(['Mesaj', cc]);
      var dc = num(user.discussionCount && user.discussionCount());
      if (dc !== null) s.push(['Konu', dc]);
      if (app.forum.attribute('gamificationExtensionEnabled')) {
        var pts = num(user.attribute('points'));
        if (pts !== null) s.push(['Puan', pts]);
      }
      if (!app.forum.attribute('ianm-follow-users.stats-on-profile')) {
        var fc = num(user.attribute('followerCount'));
        if (fc !== null) s.push(['Takipçi', fc]);
      }
      if (!s.length) return;
      items.add('kzStats', m('ul.kz-stats', s.map(function (x) { return m('li', [m('b', fmt(x[1])), m('span', x[0])]); })), 60);
    });
    E(C.UserCard.prototype, 'contentItems', function (items) {
      if (!this.attrs.kzPopover || !this.attrs.user || items.has('kzProfile')) return;
      items.add('kzProfile', m('div.kz-card-actions', m(C.LinkButton, { href: app.route.user(this.attrs.user), icon: 'fas fa-id-card', className: 'Button Button--primary kz-card-profile', onclick: closeCard }, 'Profili görüntüle')), -100);
    });

    var SEL = '[data-kz-card], .CommentPost .PostUser-name a, .CommentPost .Post-side a[href*="/u/"]';
    function anchorOf(t) {
      var a = t && t.closest ? t.closest(SEL) : null;
      if (!a || a.closest('.kz-member-card')) return null;
      return a;
    }
    function slugOf(a) {
      var s = a.getAttribute('data-kz-card');
      if (s) return s;
      var href = a.getAttribute('href') || '';
      var mm = /\/u\/([^/?#]+)/.exec(href);
      return mm ? decodeURIComponent(mm[1]) : null;
    }

    /* Dokunus algisi: medya sorgusuna ek olarak gercek isaretci turune bakilir.
       Bazi Android cihazlar/hibrit dizustuler hover:hover bildirir ama parmakla dokunulur. */
    var touchT = 0;
    function onTouchish(e) { if (!e.pointerType || e.pointerType === 'touch' || e.pointerType === 'pen') touchT = Date.now(); }
    document.addEventListener('pointerdown', onTouchish, true);
    document.addEventListener('touchstart', onTouchish, { capture: true, passive: true });
    function touchMode() {
      return (Date.now() - touchT < 1200) || !!(window.matchMedia && matchMedia('(hover: none)').matches);
    }

    document.addEventListener('click', function (e) {
      var a = anchorOf(e.target);
      if (!a) return;
      if (!touchMode()) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (card.open && card.anchor === a) return;
      e.preventDefault();
      e.stopPropagation();
      openCard(a, slugOf(a));
    }, true);

    document.addEventListener('mouseover', function (e) {
      if (touchMode()) return; /* dokunustan sonra gelen sahte fare olaylari */
      var a = anchorOf(e.target);
      if (a) {
        clearTimeout(card.leaveT);
        if (card.open && card.anchor === a) return;
        clearTimeout(card.hoverT);
        card.hoverT = setTimeout(function () { openCard(a, slugOf(a)); }, 450);
        return;
      }
      if (card.open && e.target.closest && e.target.closest('.kz-member-card')) clearTimeout(card.leaveT);
    });
    document.addEventListener('mouseout', function (e) {
      /* dokunmatik ekranlar dokunustan sonra sahte mouseout uretir: yok say */
      if (touchMode()) return;
      var from = anchorOf(e.target) || (e.target.closest && e.target.closest('.kz-member-card'));
      if (!from) return;
      clearTimeout(card.hoverT);
      var to = e.relatedTarget;
      if (to && to.closest && (to.closest('.kz-member-card') || anchorOf(to) === card.anchor)) return;
      if (card.open) card.leaveT = setTimeout(closeCard, 300);
    });
    document.addEventListener('pointerdown', function (e) {
      if (!card.open) return;
      if (e.target.closest && (e.target.closest('.kz-member-card') || anchorOf(e.target) === card.anchor)) return;
      if (e.target.closest && e.target.closest('.Modal, .modal')) return;
      closeCard();
    }, true);
    document.addEventListener('keydown', function (e) {
      if (card.open && (e.key === 'Escape' || e.key === 'Esc')) {
        var a = card.anchor;
        closeCard();
        if (a && a.focus) a.focus();
      }
    });
    window.addEventListener('scroll', function () {
      if (card.open && Math.abs(window.pageYOffset - card.scrollY) > 60) closeCard();
    }, { passive: true });
    window.addEventListener('resize', function () { if (card.open) closeCard(); });
    window.addEventListener('orientationchange', function () { if (card.open) closeCard(); });
    window.addEventListener('popstate', function () { if (card.open) closeCard(); });
    if (window.visualViewport) visualViewport.addEventListener('resize', function () { if (card.open) closeCard(); });
    document.addEventListener('focusin', function (e) {
      if (card.open && e.target && e.target.matches && e.target.matches('input, textarea, [contenteditable="true"]') && !e.target.closest('.kz-member-card')) closeCard();
    });
  }

  function findUserBySlug(slug) {
    if (!slug) return null;
    var all = app.store.all('users');
    for (var i = 0; i < all.length; i++) if (all[i].slug() === slug || all[i].username() === slug) return all[i];
    return null;
  }

  function openCard(anchor, slug) {
    var user = findUserBySlug(slug);
    if (!user) {
      if (!slug) return;
      app.store.find('users', slug, { bySlug: true }, { errorHandler: function () {} }).then(function (u) {
        if (u && document.contains(anchor)) openCard(anchor, u.slug());
      }).catch(function () {});
      return;
    }
    if (!card.host) {
      card.host = document.createElement('div');
      card.host.className = 'kz-card-host';
      document.body.appendChild(card.host);
      m.mount(card.host, {
        view: function () {
          if (!card.open || !card.user) return null;
          return m('div.kz-member-card', { role: 'dialog', 'aria-label': card.user.displayName() + ' üye kartı' },
            m(C.UserCard, { user: card.user, className: 'UserCard--popover kz-card', controlsButtonClassName: 'Button Button--icon Button--flat', kzPopover: true }));
        },
        onupdate: positionCard,
        oncreate: positionCard,
      });
    }
    card.user = user;
    card.anchor = anchor;
    card.open = true;
    card.scrollY = window.pageYOffset;
    m.redraw.sync();
    positionCard();
    var id = user.id();
    if (!card.fetched[id] || Date.now() - card.fetched[id] > 300000) {
      card.fetched[id] = Date.now();
      app.store.find('users', id, {}, { errorHandler: function () {} }).then(function () {
        if (card.open) { m.redraw.sync(); positionCard(); }
      }).catch(function () {});
    }
  }
  function positionCard() {
    if (!card.open || !card.host) return;
    var el = card.host.querySelector('.kz-member-card');
    if (!el || !card.anchor || !document.contains(card.anchor)) return;
    var vw = document.documentElement.clientWidth;
    var vh = window.innerHeight;
    var w = Math.min(360, vw - 16);
    el.style.width = w + 'px';
    var r = card.anchor.getBoundingClientRect();
    var h = el.offsetHeight;
    var left = Math.max(8, Math.min(r.left, vw - w - 8));
    var top = r.bottom + 8;
    if (top + h > vh - 8 && r.top - h - 8 > 8) top = r.top - h - 8;
    if (top + h > vh - 8) top = Math.max(8, vh - h - 8);
    el.style.left = Math.round(left) + 'px';
    el.style.top = Math.round(top) + 'px';
    el.style.maxHeight = vh - 16 + 'px';
  }
  function closeCard() {
    clearTimeout(card.hoverT);
    clearTimeout(card.leaveT);
    if (!card.open) return;
    card.open = false;
    card.anchor = null;
    m.redraw();
  }
  KZ.closeCard = closeCard;

  /* ---------- 8) profil ---------- */
  function featProfile() {
    var UP = R('forum/components/UserPage');
    if (!UP) return;
    E(UP.prototype, 'show', function () {
      closeCard();
    });
  }

  /* ---------- 9) editor ---------- */
  var COLORS = [
    ['Kırmızı', '#E05252'], ['Turuncu', '#E8913A'], ['Sarı', '#E6C84A'], ['Yeşil', '#3FB27F'],
    ['Turkuaz', '#00A3E0'], ['Mavi', '#2F6FDB'], ['Mor', '#9B6BDF'], ['Gri', '#B8C4D0'],
  ];
  var SIZES = [['Küçük', 12], ['Normal', 15], ['Büyük', 20], ['Çok büyük', 26]];

  function editorOf(te) {
    return te && te.attrs && te.attrs.composer && te.attrs.composer.editor;
  }
  function wrapSel(te, open, close) {
    var ed = editorOf(te);
    if (!ed || !ed.getSelectionRange) return;
    var r = ed.getSelectionRange();
    var s = Math.min(r[0], r[1]), e = Math.max(r[0], r[1]);
    ed.insertAt(e, close, true);
    ed.insertAt(s, open, true);
    if (ed.setSelectionRange) ed.setSelectionRange(s + open.length, e + open.length);
    else if (ed.moveCursorTo) ed.moveCursorTo(e + open.length);
  }
  function insertBlock(te, text) {
    var ed = editorOf(te);
    if (!ed) return;
    var r = ed.getSelectionRange();
    var pos = Math.max(r[0], r[1]);
    ed.insertAt(pos, text, true);
  }

  function makeVideoModal() {
    if (!C.Modal) return null;
    class KzVideoModal extends C.Modal {
      oninit(vnode) {
        super.oninit(vnode);
        this.url = '';
        this.err = '';
      }
      className() { return 'KzVideoModal Modal--small'; }
      title() { return 'Video ekle'; }
      content() {
        var self = this;
        return m('div.Modal-body', [
          m('p.helpText', 'YouTube bağlantısını yapıştırın. Bağlantı gönderide oynatıcı olarak gösterilir.'),
          m('div.Form-group', [
            m('input.FormControl', {
              type: 'url', inputmode: 'url', placeholder: 'https://www.youtube.com/watch?v=…', value: this.url,
              oninput: function (e) { self.url = e.target.value; self.err = ''; },
            }),
            this.err ? m('p.kz-form-err', this.err) : null,
          ]),
          m('div.Form-group', m(C.Button, { className: 'Button Button--primary Button--block', type: 'submit' }, 'Ekle')),
        ]);
      }
      onsubmit(e) {
        e.preventDefault();
        var u = (this.url || '').trim();
        if (!/^https?:\/\/(www\.|m\.)?(youtube\.com\/(watch\?|shorts\/|embed\/)|youtu\.be\/)/i.test(u)) {
          this.err = 'Geçerli bir YouTube bağlantısı girin.';
          return;
        }
        var cb = this.attrs.onInsert;
        this.hide();
        if (cb) cb(u);
      }
    }
    return KzVideoModal;
  }

  function featEditor() {
    var TE = R('common/components/TextEditor');
    if (!TE || !C.Dropdown || !C.Button) return;
    var VideoModal = makeVideoModal();

    /* arac cubugunu yazi alaninin USTUNE ayri bir satir olarak al.
       Alt satir (.Composer-footer) Flarum'un yukseklik hesabinda oldugu gibi kalir. */
    O(TE.prototype, 'view', function (original) {
      if (!this.attrs.composer || this.attrs.composer !== app.composer || this.loading) return original();
      var tools = this.toolbarItems().toArray();
      return m('div.TextEditor.kz-te', [
        m('ul.TextEditor-controls.kz-te-toolbar', { 'aria-label': 'Biçimlendirme araçları' }, m('li.TextEditor-toolbar', tools)),
        m('div.TextEditor-editorContainer'),
        m('ul.TextEditor-controls.Composer-footer.kz-te-footer', C.listItems(this.controlItems().toArray())),
      ]);
    });

    E(TE.prototype, 'toolbarItems', function (items) {
      var te = this;
      if (!this.attrs.composer) return;
      var rich = !!this.tiptapEditor;
      var tt = this.tiptapEditor;
      function btn(label, ic, fn, cls) {
        return m(C.Button, {
          className: 'Button Button--link kz-fmt-item' + (cls ? ' ' + cls : ''), icon: ic, type: 'button',
          onclick: function (e) { e.preventDefault(); safe('fmt', fn); },
        }, label);
      }
      var list = [];
      if (rich && tt) {
        list.push(btn('Geri al', 'fas fa-undo', function () { tt.chain().focus().undo().run(); }));
        list.push(btn('Yinele', 'fas fa-redo', function () { tt.chain().focus().redo().run(); }));
        list.push(btn('Biçimi temizle', 'fas fa-remove-format', function () { tt.chain().focus().unsetAllMarks().clearNodes().run(); }));
        list.push(m(C.Separator));
      }
      list.push(btn('Altı çizili', 'fas fa-underline', function () { wrapSel(te, '[u]', '[/u]'); }));
      list.push(btn('Ortala', 'fas fa-align-center', function () { wrapSel(te, '[center]', '[/center]'); }));
      list.push(m('span.kz-fmt-head', { itemClassName: 'Dropdown-header' }, 'Yazı rengi'));
      list.push(m('div.kz-swatches', { itemClassName: 'kz-swatchRow' }, COLORS.map(function (c) {
        return m('button.kz-swatch', {
          type: 'button', title: c[0], 'aria-label': 'Renk: ' + c[0], style: { '--sw': c[1] },
          onclick: function (e) { e.preventDefault(); wrapSel(te, '[color=' + c[1] + ']', '[/color]'); },
        });
      })));
      list.push(m('span.kz-fmt-head', { itemClassName: 'Dropdown-header' }, 'Yazı boyutu'));
      SIZES.forEach(function (s) {
        list.push(btn(s[0] + ' (' + s[1] + ')', 'fas fa-text-height', function () { wrapSel(te, '[size=' + s[1] + ']', '[/size]'); }));
      });
      list.push(m(C.Separator));
      if (VideoModal) {
        list.push(btn('Video (YouTube)', 'fab fa-youtube', function () {
          app.modal.show(VideoModal, { onInsert: function (url) { insertBlock(te, '\n' + url + '\n'); } }, true);
        }));
      }
      if (!rich) {
        list.push(btn('Tablo', 'fas fa-table', function () {
          insertBlock(te, '\n\n| Başlık 1 | Başlık 2 |\n|---|---|\n| Hücre | Hücre |\n\n');
        }));
      }
      items.add('kzFormat', m(C.Dropdown, {
        className: 'kz-fmt',
        buttonClassName: 'Button Button--icon Button--link kz-fmt-toggle',
        menuClassName: 'kz-fmt-menu',
        icon: 'fas fa-palette',
        label: '',
        accessibleToggleLabel: 'KUZGUN biçimlendirme menüsü',
        tooltip: undefined,
      }, list), -20);
    });

    /* telefonda arac cubugu yatay kayar; acilan menuyu kirpilmamasi icin ekrana sabitle */
    $(document).on('shown.bs.dropdown.kuzgun', '.kz-te-toolbar .Dropdown, .kz-te-toolbar .ButtonGroup', function () {
      var menu = this.querySelector(':scope > .Dropdown-menu');
      var bar = this.closest('.kz-te-toolbar');
      if (!menu || !bar) return;
      if (isPhone()) {
        var rb = bar.getBoundingClientRect();
        menu.classList.add('kz-menu-fixed');
        menu.style.top = Math.round(rb.bottom + 2) + 'px';
        return;
      }
      /* masaustu: yonu her acilista yeniden hesapla (core onceki konumu olcuyor) */
      var r = this.getBoundingClientRect();
      var below = window.innerHeight - r.bottom - 8;
      var above = r.top - 8;
      var need = Math.min(menu.scrollHeight, 340);
      var up = below < need && above > below;
      menu.classList.toggle('Dropdown-menu--top', up);
      menu.style.maxHeight = Math.max(160, Math.min(340, up ? above : below)) + 'px';
    });
    $(document).on('hidden.bs.dropdown.kuzgun', '.kz-te-toolbar .Dropdown, .kz-te-toolbar .ButtonGroup', function () {
      var menu = this.querySelector(':scope > .Dropdown-menu');
      if (menu) {
        menu.classList.remove('kz-menu-fixed');
        menu.style.top = '';
        menu.style.maxHeight = '';
      }
    });
  }
})();
